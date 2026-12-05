import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";
const cors={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS","Content-Type":"application/json"};
const json=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers:cors});
const grades=["Nursery","LKG","UKG","1st Primary","2nd Primary","3rd Primary","4th Primary","5th Primary","6th","7th","8th"];
const subjects=["Mathematics","English","Urdu","Kashmiri","EVS","Science","Social Science"];
Deno.serve(async(req:Request)=>{
 if(req.method==="OPTIONS")return new Response("ok",{headers:cors});
 if(req.method!=="POST")return json({error:"Method not allowed."},405);
 const url=Deno.env.get("SUPABASE_URL")!;
 const pub=JSON.parse(Deno.env.get("SUPABASE_PUBLISHABLE_KEYS")||"{}").default;
 const secret=JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS")||"{}").default;
 if(!url||!pub||!secret)return json({error:"Server authentication is not configured."},500);
 const authHeader=req.headers.get("Authorization")||"";
 const userClient=createClient(url,pub,{global:{headers:{Authorization:authHeader}},auth:{persistSession:false,autoRefreshToken:false}});
 const admin=createClient(url,secret,{auth:{persistSession:false,autoRefreshToken:false}});
 try{
  const body=await req.json();const action=String(body.action||"");
  const token=authHeader.replace(/^Bearer\s+/i,"");
  if(!token)return json({error:"Sign-in required."},401);
  const {data:auth,error:ae}=await userClient.auth.getUser(token);
  if(ae||!auth.user)return json({error:"Sign-in required."},401);

  if(["create","publish-lesson","admin-report"].includes(action)){
   const {data:p}=await admin.from("profiles").select("role").eq("id",auth.user.id).maybeSingle();
   if(p?.role!=="super_admin")return json({error:"Super Administrator access required."},403);
   if(action==="admin-report"){
    const {data:students,error}=await admin.from("students").select("student_id,name,grade,school_name,stars,quizzes_won,total_answered,correct_answered,created_at").order("created_at",{ascending:false}).limit(1000);
    if(error)return json({error:"Could not load student reports."},500);
    return json({students:students||[]});
   }
   if(action==="create"){
    const s=body.student||{},name=String(s.name||"").trim().slice(0,80),pin=String(s.pin||""),grade=String(s.grade||"");
    if(!name||!grades.includes(grade)||!/^\d{6,12}$/.test(pin))return json({error:"Provide a student name, valid class, and a 6–12 digit PIN."},400);
    const sid="MLA-"+Array.from(crypto.getRandomValues(new Uint8Array(5))).map(x=>x.toString(16).padStart(2,"0")).join("").toUpperCase().slice(0,10);
    const email=`${sid.toLowerCase()}@student.magic-learning-academy.invalid`;
    const {data:created,error:ce}=await admin.auth.admin.createUser({email,password:pin,email_confirm:true,app_metadata:{role:"student",student_id:sid}});
    if(ce||!created.user)return json({error:"Could not create student account. Please retry."},400);
    const {error:pe}=await admin.from("profiles").insert({id:created.user.id,email,role:"student"});
    if(pe){await admin.auth.admin.deleteUser(created.user.id);return json({error:"Could not create student profile."},500);}
    const {data:student,error:se}=await admin.from("students").insert({auth_user_id:created.user.id,student_id:sid,name,parent_name:String(s.parent_name||"").trim().slice(0,80),grade,school_name:String(s.school_name||"").trim().slice(0,150),school_address:String(s.school_address||"").trim().slice(0,300),avatar:"🦁"}).select("id,auth_user_id,student_id,name,grade,school_name").single();
    if(se||!student){await admin.from("profiles").delete().eq("id",created.user.id);await admin.auth.admin.deleteUser(created.user.id);return json({error:"Could not save student record."},500);}
    return json({student});
   }
   const l=body.lesson||{},grade=String(l.grade||""),subject=String(l.subject_name||""),title=String(l.title||"").trim(),content=String(l.content||"").trim();
   if(!grades.includes(grade)||!subjects.includes(subject)||!title||!content)return json({error:"Class, subject, lesson title and content are required."},400);
   if(subject==="EVS"&&!["3rd Primary","4th Primary","5th Primary"].includes(grade))return json({error:"EVS is available for Classes 3–5."},400);
   if(["Science","Social Science"].includes(subject)&&!["6th","7th","8th"].includes(grade))return json({error:"Science and Social Science are available for Classes 6–8."},400);
   const qs=Array.isArray(l.questions)?l.questions:[];
   if(qs.length>30)return json({error:"A lesson may contain at most 30 questions."},400);
   for(const [i,q] of qs.entries())if(!q.question||!Array.isArray(q.options)||q.options.length<2||q.options.length>6||!q.options.includes(q.answer))return json({error:`Question ${i+1} needs a question, 2–6 options, and an answer that matches one option.`},400);
   const {data:sub,error:subErr}=await admin.from("subjects").select("id").eq("name",subject).single();
   if(subErr||!sub)return json({error:"Subject configuration is missing."},500);
   const payload={grade,subject_id:sub.id,subject_name:subject,title,content,example:String(l.example||""),activity:String(l.activity||""),language_code:subject==="Urdu"?"ur":subject==="Kashmiri"?"ks-Arab":"en",questions:qs,published:true,curriculum_source:"Teacher-authored lesson; map to the current J&K SCERT / JKBOSE textbook before formal classroom use."};
   const {data:old}=await admin.from("lessons").select("id").eq("grade",grade).eq("subject_name",subject).eq("title",title).maybeSingle();
   const result=old?await admin.from("lessons").update(payload).eq("id",old.id):await admin.from("lessons").insert(payload);
   if(result.error)return json({error:"Could not publish lesson."},500);
   return json({success:true});
  }
  if(action==="submit-quiz"){
   const {data:student,error:se}=await admin.from("students").select("id,grade").eq("auth_user_id",auth.user.id).maybeSingle();
   if(se||!student)return json({error:"Student account not found."},403);
   const lessonId=String(body.lessonId||"");
   const {data:lesson,error:le}=await admin.from("lessons").select("id,grade,subject_name,questions,published").eq("id",lessonId).eq("published",true).single();
   if(le||!lesson||lesson.grade!==student.grade||!Array.isArray(lesson.questions)||!lesson.questions.length)return json({error:"Lesson quiz is unavailable."},404);
   const answers=Array.isArray(body.answers)?body.answers:[];
   if(answers.length!==lesson.questions.length)return json({error:"The submitted answer set is incomplete."},400);
   let correct=0;for(let i=0;i<lesson.questions.length;i++)if(String(answers[i]??"")===String(lesson.questions[i].answer??""))correct++;
   const total=lesson.questions.length,points=correct*10,seconds=Math.max(0,Math.min(7200,Number(body.durationSeconds)||0));
   const {data:attempt,error:ie}=await admin.from("quiz_attempts").insert({student_id:student.id,subject_name:lesson.subject_name||"Mathematics",grade:student.grade,score:Math.round(correct/total*100),total_questions:total,correct_answers:correct,points,duration_seconds:seconds}).select("id").single();
   if(ie)return json({error:"Could not save quiz result. Please retry."},500);
   const activityKey=`lesson:${lesson.grade}:${lesson.subject_name}:${lesson.id}`;
   const {error:pe}=await admin.from("student_progress").upsert({student_id:student.id,activity_key:activityKey,progress_data:{completed:true,quiz_score:correct,quiz_total:total,completed_at:new Date().toISOString()},updated_at:new Date().toISOString()},{onConflict:"student_id,activity_key"});
   if(pe)return json({error:"The quiz was scored, but progress did not sync. Please contact the administrator."},500);
   const {data:stats}=await admin.from("students").select("stars,quizzes_won,total_answered,correct_answered").eq("id",student.id).single();
   return json({correct,total,points,score:Math.round(correct/total*100),attemptId:attempt.id,student:stats});
  }
  return json({error:"Unknown action."},400);
 }catch(_){return json({error:"The request could not be completed."},500);}
});
