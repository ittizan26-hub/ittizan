# اتزان (Ittizan)

تطبيق اتزان لجمعية الوفاء الأسرية: الواجهة (Frontend) والباك اند على Supabase، حسب وثيقة متطلبات النظام (SRS).

```
frontend/   واجهة التطبيق (HTML وCSS وJavaScript، بدون أدوات بناء)
supabase/   الباك اند: قاعدة البيانات والدوال على الخادم
```

## الواجهة: `frontend/`

افتح `frontend/index.html` في المتصفح. التفاصيل في `frontend/README.md`.

## الباك اند: `supabase/`

### `supabase/migrations/`: قاعدة البيانات (SQL)
تُنفَّذ بالترتيب حسب التاريخ في اسم الملف.

| الملف | المحتوى | يغطي في SRS |
|---|---|---|
| `..._create_ittizan_tables.sql` | الجداول، المفاتيح، قيد الحالة، الحذف التلقائي، إنشاء صف المستخدم عند التسجيل | 7.1، 7.2 |
| `..._ittizan_rls_policies.sql` | سياسات حماية الصفوف (RLS) والصلاحيات | 8.1 |
| `..._ittizan_seed_data.sql` | البيانات الأولية الأولى | 3.2–3.5 |
| `..._revoke_rls_auto_enable_execute.sql` | إغلاق صلاحية تنفيذ دالة أنشأها Supabase (تنبيه أمني) | 8 |
| `..._suggestion_and_challenge_count_functions.sql` | دالة الاقتراح، ودالة عدد من أكمل كل تحدي | 3.4.1، 3.5 |
| `20261021_align_schema_with_frontend.sql` | مطابقة القاعدة لنموذج بيانات الواجهة (profiles، recommendation_feedback) ونقل قوائمها: ١٨ اهتمام، ٤٨ نشاط، ١٧ تحدي | 3، 7 |
| `20261027_feedback_rated_at_on_update.sql` | تحديث وقت التقييم عند تغييره | 3.4.4 |

### `supabase/functions/`: الدوال على الخادم (TypeScript)

| الدالة | الوظيفة | يغطي في SRS |
|---|---|---|
| `delete-account` | حذف حساب المستخدم وكل بياناته من جهة الخادم | 3.1.8 |
| `discover-nearby` | البحث عن أماكن قريبة عبر OpenStreetMap من الخادم، بدون تخزين موقع المستخدم | 3.4.3، 5.3 |
