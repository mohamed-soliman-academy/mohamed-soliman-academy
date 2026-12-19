MOHAMED SOLIMAN ACADEMY — BACKEND SETUP (FIRST CONNECTION)

الهدف من هذه المرحلة:
- تجهيز قاعدة بيانات للكورسات والدروس والملفات.
- إعداد أساس حسابات الطلاب والأدوار.
- وضع قواعد وصول (RLS) حتى لا يستطيع الطالب تعديل محتوى الأكاديمية أو رؤية تقدم طالب آخر.

مهم:
هذه الحزمة تجهّز مخطط قاعدة البيانات وملفات الربط فقط. لم يتم إنشاء مشروع Supabase أو ربط الموقع فعليًا؛ هذا يتطلب مشروعًا تملكه أنت ومفاتيحه العامة.

الخطوات:
1) أنشئ مشروعًا جديدًا في Supabase من الموقع الرسمي: https://supabase.com/
2) افتح SQL Editor داخل مشروعك.
3) افتح الملف supabase/schema.sql وانسخ محتواه كاملًا إلى SQL Editor ثم شغّل الاستعلام.
4) من Project Settings > API انسخ Project URL و anon/public key.
5) انسخ supabase/supabase-config.example.js إلى مجلد الموقع الرئيسي وغيّر اسمه إلى supabase-config.js.
6) ضع Project URL و anon/public key في الملف الجديد.
7) لا ترسل المفاتيح في المحادثة، ولا تضع service_role key في ملفات المتصفح أو GitHub.

ترقية حساب المالك إلى Admin:
- أنشئ حسابك بنفسك من نظام التسجيل الذي سنضيفه في المرحلة التالية.
- بعد التسجيل، افتح Authentication > Users وخذ UUID الخاص بحسابك.
- نفّذ في SQL Editor (استبدل UUID فقط بمعرّف حسابك):
  update public.profiles
  set role = 'admin'
  where id = 'PUT-YOUR-USER-UUID-HERE';

ملاحظات أمنية:
- لا تجعل التسجيل العام يختار role=admin.
- لا تستخدم service_role key في الواجهة الأمامية أبدًا.
- قواعد RLS في schema.sql هي خط الدفاع الأساسي، لكن يجب اختبارها قبل إطلاق المنصة.
- تخزين الفيديوهات وملفات PDF يحتاج إعداد Storage وسياسات منفصلة في المرحلة التالية.
- قاعدة البيانات لا تعني أن تسجيل الدخول أو لوحة الإدارة في الموقع أصبحا يعملان تلقائيًا؛ سنكمل ربط الواجهة بعد إنشاء مشروع Supabase.

الملفات الجديدة:
- supabase/schema.sql
- supabase/supabase-config.example.js
- supabase/supabase-client.js
