BAC Algérie — 2000 à 2026
============================

المشروع يحتوي على أرشيف منظم لكل دورات البكالوريا من 2000 إلى 2026.

المجلد النهائي المقترح:
D:\bac-algerie

هيكل ملفات PDF:
exams\YEAR\STREAM\SUBJECT\exam.pdf
corrections\YEAR\STREAM\SUBJECT\correction.pdf

مثال موضوع الرياضيات، شعبة علوم تجريبية، سنة 2026:
D:\bac-algerie\exams\2026\experimental-sciences\mathematics\exam.pdf

تصحيحه:
D:\bac-algerie\corrections\2026\experimental-sciences\mathematics\correction.pdf

طريقة التثبيت على Windows:
1. فك ضغط الملف.
2. شغّل INSTALL_TO_D.bat.
3. سيُنسخ المشروع إلى D:\bac-algerie.
4. شغّل D:\bac-algerie\START_SERVER.bat.
5. افتح http://localhost:8000.

النشر على GitHub أو Vercel:
- ارفع محتويات مجلد bac-algerie كاملة.
- لا ترفع الملف المضغوط وحده.
- ملف index.html موجود في جذر المشروع ولا يحتاج إلى عملية build.

مهم:
- ملفات PDF نفسها غير مضمنة حاليًا.
- بعد إضافة ملف PDF، غيّر exam_available أو correction_available إلى true
  داخل ملف data\YEAR.json حتى يصبح الزر فعالًا.
- سنوات 2000–2007 مصنفة ضمن legacy بسبب اختلاف شعب النظام القديم.
