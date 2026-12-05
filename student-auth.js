/* Secure Student ID + PIN authentication. All provisioning is server-side. */
(function(){
  const client=()=>window.magicAcademySupabase;
  async function invoke(action,body){
    const c=client(); if(!c) throw new Error('The academy cloud service is unavailable.');
    const {data:{session}}=await c.auth.getSession();
    const {data,error}=await c.functions.invoke('academy-students',{body:{action,...body},headers:session?{Authorization:'Bearer '+session.access_token}:{}});
    if(error) throw new Error(error.message||'Student account request failed.');
    if(data?.error) throw new Error(data.error);
    return data;
  }
  window.MagicStudentAuth={
    async signIn(studentId,pin){
      const sid=String(studentId||'').trim().toUpperCase(), secret=String(pin||'');
      if(!/^MLA-[A-F0-9]{10}$/.test(sid)||!/^\d{6,12}$/.test(secret)) throw new Error('Invalid Student ID or PIN.');
      const email=`${sid.toLowerCase()}@student.magic-learning-academy.invalid`;
      const {data,error}=await client().auth.signInWithPassword({email,password:secret});
      if(error||!data.user) throw new Error('Invalid Student ID or PIN.');
      const {data:student,error:studentError}=await client().from('students').select('id,student_id,name,grade,school_name,photo_url,avatar,stars,quizzes_won,total_answered,correct_answered').eq('auth_user_id',data.user.id).maybeSingle();
      if(studentError||!student) { await client().auth.signOut(); throw new Error('Student account is not active.'); }
      return {...student,user_id:data.user.id};
    },
    async createStudent(payload){return invoke('create',{student:payload});},
    async signOut(){const {error}=await client().auth.signOut();if(error)throw error;},
    async current(){
      const c=client(); if(!c)return null;
      const {data:{session}}=await c.auth.getSession(); if(!session)return null;
      const {data:userData,error:userError}=await c.auth.getUser(); if(userError||!userData.user)return null;
      const {data,error}=await c.from('students').select('id,student_id,name,grade,school_name,photo_url,avatar,stars,quizzes_won,total_answered,correct_answered').eq('auth_user_id',userData.user.id).maybeSingle();
      if(error)throw error; return data?{...data,user_id:userData.user.id}:null;
    }
  };
})();
