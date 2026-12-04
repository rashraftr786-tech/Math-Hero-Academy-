/* Student-owned progress, quiz records and public-safe leaderboard reads. */
(function(){
 const c=()=>window.magicAcademySupabase;
 window.MagicProgress={
  async load(studentId){const {data,error}=await c().from('student_progress').select('activity_key,progress_data,updated_at').eq('student_id',studentId);if(error)throw error;return Object.fromEntries((data||[]).map(x=>[x.activity_key,x.progress_data]));},
  async save(studentId,key,value){const {error}=await c().from('student_progress').upsert({student_id:studentId,activity_key:key,progress_data:value,updated_at:new Date().toISOString()},{onConflict:'student_id,activity_key'});if(error)throw error;},
  async submit(lessonId,answers,seconds){const {data,error}=await c().functions.invoke('academy-students',{body:{action:'submit-quiz',lessonId,answers,durationSeconds:seconds||0}});if(error)throw error;if(data?.error)throw new Error(data.error);return data;},
  async leaderboard(type,subject){let q=c().from('leaderboard_scores').select('display_name,grade,avatar,points,quizzes_completed,correct_answers,total_answers,subject_name,score_date').eq('board_type',type);if(type==='today'){const day=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata'}).format(new Date());q=q.eq('score_date',day);}if(type==='subject')q=q.eq('subject_name',subject);const {data,error}=await q.order('points',{ascending:false}).order('quizzes_completed',{ascending:false}).limit(100);if(error)throw error;return data||[];},
  async attempts(studentId){const {data,error}=await c().from('quiz_attempts').select('subject_name,grade,score,correct_answers,total_questions,points,created_at').eq('student_id',studentId).order('created_at',{ascending:false}).limit(50);if(error)throw error;return data||[];}
 };
})();
