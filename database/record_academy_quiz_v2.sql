-- Already applied to the connected Supabase project.
-- Kept here as a deployment reference for the transactional quiz/rewards backend.
-- Execute with a database owner, then grant execution only to service_role.

create or replace function public.record_academy_quiz_v2(
  p_student_id uuid,p_lesson_id uuid,p_subject_name text,p_grade text,
  p_points integer,p_correct_answers integer,p_total_answers integer,p_score integer,p_duration_seconds integer
) returns jsonb
language plpgsql security definer set search_path=public
as $$
declare
  s public.students%rowtype;
  v_attempt_id uuid;
  d date := current_date;
  v_activity_key text := 'lesson:'||p_grade||':'||p_subject_name||':'||p_lesson_id::text;
begin
  if p_points < 0 or p_correct_answers < 0 or p_total_answers <= 0 or p_correct_answers > p_total_answers
     or p_score < 0 or p_score > 100 or p_duration_seconds < 0 or p_duration_seconds > 7200 then
    raise exception 'Invalid quiz totals';
  end if;
  insert into public.quiz_attempts(student_id,subject_name,grade,score,total_questions,correct_answers,points,duration_seconds)
  values(p_student_id,p_subject_name,p_grade,p_score,p_total_answers,p_correct_answers,p_points,p_duration_seconds)
  returning id into v_attempt_id;
  insert into public.student_progress(student_id,activity_key,progress_data,updated_at)
  values(p_student_id,v_activity_key,jsonb_build_object('completed',true,'quiz_score',p_correct_answers,'quiz_total',p_total_answers,'completed_at',now()),now())
  on conflict(student_id,activity_key) do update set progress_data=excluded.progress_data,updated_at=now();
  update public.students set stars=coalesce(stars,0)+p_points,
    quizzes_won=coalesce(quizzes_won,0)+case when p_score>=80 then 1 else 0 end,
    total_answered=coalesce(total_answered,0)+p_total_answers,
    correct_answered=coalesce(correct_answered,0)+p_correct_answers,updated_at=now()
  where id=p_student_id returning * into s;
  if not found then raise exception 'Student not found'; end if;
  insert into public.leaderboard_scores(student_id,board_type,subject_name,score_date,display_name,grade,avatar,points,quizzes_completed,correct_answers,total_answers,updated_at)
  values(s.id,'general','All',date '1970-01-01',s.name,s.grade,coalesce(s.avatar,'🦁'),p_points,1,p_correct_answers,p_total_answers,now())
  on conflict(student_id,board_type,subject_name,score_date) do update set points=leaderboard_scores.points+excluded.points,quizzes_completed=leaderboard_scores.quizzes_completed+1,correct_answers=leaderboard_scores.correct_answers+excluded.correct_answers,total_answers=leaderboard_scores.total_answers+excluded.total_answers,display_name=excluded.display_name,grade=excluded.grade,avatar=excluded.avatar,updated_at=now();
  insert into public.leaderboard_scores(student_id,board_type,subject_name,score_date,display_name,grade,avatar,points,quizzes_completed,correct_answers,total_answers,updated_at)
  values(s.id,'today','All',d,s.name,s.grade,coalesce(s.avatar,'🦁'),p_points,1,p_correct_answers,p_total_answers,now())
  on conflict(student_id,board_type,subject_name,score_date) do update set points=leaderboard_scores.points+excluded.points,quizzes_completed=leaderboard_scores.quizzes_completed+1,correct_answers=leaderboard_scores.correct_answers+excluded.correct_answers,total_answers=leaderboard_scores.total_answers+excluded.total_answers,display_name=excluded.display_name,grade=excluded.grade,avatar=excluded.avatar,updated_at=now();
  insert into public.leaderboard_scores(student_id,board_type,subject_name,score_date,display_name,grade,avatar,points,quizzes_completed,correct_answers,total_answers,updated_at)
  values(s.id,'subject',p_subject_name,date '1970-01-01',s.name,s.grade,coalesce(s.avatar,'🦁'),p_points,1,p_correct_answers,p_total_answers,now())
  on conflict(student_id,board_type,subject_name,score_date) do update set points=leaderboard_scores.points+excluded.points,quizzes_completed=leaderboard_scores.quizzes_completed+1,correct_answers=leaderboard_scores.correct_answers+excluded.correct_answers,total_answers=leaderboard_scores.total_answers+excluded.total_answers,display_name=excluded.display_name,grade=excluded.grade,avatar=excluded.avatar,updated_at=now();
  return jsonb_build_object('attempt_id',v_attempt_id,'student',jsonb_build_object('stars',s.stars,'quizzes_won',s.quizzes_won,'total_answered',s.total_answered,'correct_answered',s.correct_answered));
end;
$$;
revoke all on function public.record_academy_quiz_v2(uuid,uuid,text,text,integer,integer,integer,integer,integer) from public,anon,authenticated;
grant execute on function public.record_academy_quiz_v2(uuid,uuid,text,text,integer,integer,integer,integer,integer) to service_role;
