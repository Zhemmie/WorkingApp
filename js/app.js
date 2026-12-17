/* ---------------- imported spreadsheet data (seed) ---------------- */
/* Loaded once into localStorage the first time this file runs in a browser.
   Editing here has no effect after that first load -- use the in-app
   Backup/Restore buttons to manage data from then on. */
const SEED_DATA = {"timesheet":[{"date":"2023-06-26","clockIn":"08:08","clockOut":"16:38","lunchOut":"13:56","lunchIn":"14:26","break1":"11:38","break2":"14:38","shiftHr":8,"shiftMin":0},{"date":"2023-06-27","clockIn":"08:13","clockOut":"16:13","break1":"11:43","break2":"14:13","shiftHr":8,"shiftMin":0},{"date":"2023-06-28","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2023-06-29","clockIn":"07:57","clockOut":"15:57","break1":"11:27","break2":"13:57","shiftHr":8,"shiftMin":0},{"date":"2023-06-30","clockIn":"07:55","clockOut":"15:55","break1":"11:25","break2":"13:55","shiftHr":8,"shiftMin":0},{"date":"2023-07-03","clockIn":"06:00","clockOut":"17:20","lunchOut":"09:30","lunchIn":"12:50","break1":"09:30","break2":"15:20","shiftHr":8,"shiftMin":0},{"date":"2023-07-04","clockIn":"08:19","clockOut":"16:19","break1":"11:49","break2":"14:19","shiftHr":8,"shiftMin":0},{"date":"2023-07-05","clockIn":"08:05","clockOut":"17:15","lunchOut":"11:53","lunchIn":"13:03","break1":"11:35","break2":"15:15","shiftHr":8,"shiftMin":0},{"date":"2023-07-06","clockIn":"07:46","clockOut":"16:16","lunchOut":"12:15","lunchIn":"12:45","break1":"11:16","break2":"14:16","shiftHr":8,"shiftMin":0},{"date":"2023-07-07","clockIn":"08:46","clockOut":"17:43","lunchOut":"12:40","lunchIn":"13:37","break1":"12:16","break2":"15:43","shiftHr":8,"shiftMin":0},{"date":"2023-07-10","clockIn":"10:26","clockOut":"18:26","break1":"13:56","break2":"16:26","shiftHr":8,"shiftMin":0},{"date":"2023-07-11","clockIn":"08:33","clockOut":"16:33","break1":"12:03","break2":"14:33","shiftHr":8,"shiftMin":0},{"date":"2023-07-12","clockIn":"08:20","clockOut":"16:20","break1":"11:50","break2":"14:20","shiftHr":8,"shiftMin":0},{"date":"2023-07-13","clockIn":"08:05","clockOut":"16:29","lunchOut":"12:23","lunchIn":"12:47","break1":"11:35","break2":"14:29","shiftHr":8,"shiftMin":0},{"date":"2023-07-14","clockIn":"08:16","clockOut":"17:00","lunchOut":"12:38","lunchIn":"13:22","break1":"11:46","break2":"15:00","shiftHr":8,"shiftMin":0},{"date":"2023-07-17","clockIn":"08:15","clockOut":"16:57","lunchOut":"13:42","lunchIn":"14:24","break1":"11:45","break2":"14:57","shiftHr":8,"shiftMin":0},{"date":"2023-07-18","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2023-07-19","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2023-07-20","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2023-07-21","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2023-07-24","clockIn":"09:18","clockOut":"17:18","break1":"12:48","break2":"15:18","shiftHr":8,"shiftMin":0},{"date":"2023-07-25","clockIn":"09:01","clockOut":"17:01","break1":"12:31","break2":"15:01","shiftHr":8,"shiftMin":0},{"date":"2023-07-26","clockIn":"08:16","clockOut":"17:26","lunchOut":"10:50","lunchIn":"12:00","break1":"11:46","break2":"15:26","shiftHr":8,"shiftMin":0},{"date":"2023-07-27","clockIn":"08:27","clockOut":"16:57","lunchOut":"12:11","lunchIn":"12:41","break1":"11:57","break2":"14:57","shiftHr":8,"shiftMin":0},{"date":"2023-07-28","clockIn":"08:18","clockOut":"16:18","break1":"11:48","break2":"14:18","shiftHr":8,"shiftMin":0},{"date":"2023-07-31","clockIn":"08:11","clockOut":"16:59","lunchOut":"12:01","lunchIn":"12:49","break1":"11:41","break2":"14:59","shiftHr":8,"shiftMin":0},{"date":"2023-08-01","clockIn":"08:13","clockOut":"16:13","break1":"11:43","break2":"14:13","shiftHr":8,"shiftMin":0},{"date":"2023-08-02","clockIn":"09:03","clockOut":"17:23","lunchOut":"12:40","lunchIn":"13:00","break1":"12:33","break2":"15:23","shiftHr":8,"shiftMin":0},{"date":"2023-08-03","clockIn":"08:48","clockOut":"16:48","break1":"12:18","break2":"14:48","shiftHr":8,"shiftMin":0},{"date":"2023-08-04","clockIn":"07:48","clockOut":"16:26","lunchOut":"11:22","lunchIn":"12:00","break1":"11:18","break2":"14:26","shiftHr":8,"shiftMin":0},{"date":"2023-08-07","clockIn":"08:56","clockOut":"08:56","break1":"12:26","break2":"06:56","shiftHr":0,"shiftMin":0},{"date":"2023-08-08","clockIn":"08:01","clockOut":"16:01","break1":"11:31","break2":"14:01","shiftHr":8,"shiftMin":0},{"date":"2023-08-09","clockIn":"08:05","clockOut":"16:35","lunchOut":"12:04","lunchIn":"12:34","break1":"11:35","break2":"14:35","shiftHr":8,"shiftMin":0},{"date":"2023-08-10","clockIn":"08:11","clockOut":"16:11","break1":"11:41","break2":"14:11","shiftHr":8,"shiftMin":0},{"date":"2023-08-11","clockIn":"08:25","clockOut":"16:25","break1":"11:55","break2":"14:25","shiftHr":8,"shiftMin":0},{"date":"2023-08-14","clockIn":"08:51","clockOut":"16:51","break1":"12:21","break2":"14:51","shiftHr":8,"shiftMin":0},{"date":"2023-08-15","clockIn":"07:23","clockOut":"15:23","break1":"10:53","break2":"13:23","shiftHr":8,"shiftMin":0},{"date":"2023-08-16","clockIn":"06:00","clockOut":"14:00","break1":"09:30","break2":"12:00","shiftHr":8,"shiftMin":0},{"date":"2023-08-17","clockIn":"08:20","clockOut":"16:20","break1":"11:50","break2":"14:20","shiftHr":8,"shiftMin":0},{"date":"2023-08-18","clockIn":"08:32","clockOut":"16:32","break1":"12:02","break2":"14:32","shiftHr":8,"shiftMin":0},{"date":"2023-08-21","clockIn":"08:53","clockOut":"16:53","break1":"12:23","break2":"14:53","shiftHr":8,"shiftMin":0},{"date":"2023-08-22","clockIn":"08:45","clockOut":"16:45","break1":"12:15","break2":"14:45","shiftHr":8,"shiftMin":0},{"date":"2023-08-23","clockIn":"08:16","clockOut":"17:16","lunchOut":"10:01","lunchIn":"11:01","break1":"11:46","break2":"15:16","shiftHr":8,"shiftMin":0},{"date":"2023-08-24","clockIn":"08:45","clockOut":"17:06","lunchOut":"13:52","lunchIn":"14:13","break1":"12:15","break2":"15:06","shiftHr":8,"shiftMin":0},{"date":"2023-08-25","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2023-08-28","clockIn":"08:50","clockOut":"16:50","break1":"12:20","break2":"14:50","shiftHr":8,"shiftMin":0},{"date":"2023-08-29","clockIn":"09:04","clockOut":"17:04","break1":"12:34","break2":"15:04","shiftHr":8,"shiftMin":0},{"date":"2023-08-30","clockIn":"09:03","clockOut":"17:34","lunchOut":"11:49","lunchIn":"12:20","break1":"12:33","break2":"15:34","shiftHr":8,"shiftMin":0},{"date":"2023-08-31","clockIn":"08:48","clockOut":"16:48","break1":"12:18","break2":"14:48","shiftHr":8,"shiftMin":0},{"date":"2023-09-01","clockIn":"07:55","clockOut":"15:55","break1":"11:25","break2":"13:55","shiftHr":8,"shiftMin":0},{"date":"2023-09-04","shiftHr":8,"shiftMin":0,"note":"HOLIDAY"},{"date":"2023-09-05","clockIn":"07:36","clockOut":"17:36","lunchOut":"11:00","lunchIn":"13:00","break1":"11:06","break2":"15:36","shiftHr":8,"shiftMin":0},{"date":"2023-09-06","clockIn":"06:58","clockOut":"11:28","break1":"10:28","break2":"09:28","shiftHr":4,"shiftMin":30},{"date":"2023-09-07","clockIn":"07:18","clockOut":"15:21","break1":"10:48","break2":"13:21","shiftHr":8,"shiftMin":3},{"date":"2023-09-08","clockIn":"08:31","clockOut":"16:31","break1":"12:01","break2":"14:31","shiftHr":8,"shiftMin":0},{"date":"2023-09-11","clockIn":"08:20","clockOut":"16:20","break1":"11:50","break2":"14:20","shiftHr":8,"shiftMin":0},{"date":"2023-09-12","clockIn":"08:56","clockOut":"16:56","break1":"12:26","break2":"14:56","shiftHr":8,"shiftMin":0},{"date":"2023-09-13","clockIn":"09:15","clockOut":"17:56","lunchOut":"11:04","lunchIn":"11:45","break1":"12:45","break2":"15:56","shiftHr":8,"shiftMin":0},{"date":"2023-09-14","clockIn":"09:10","clockOut":"17:46","lunchOut":"13:49","lunchIn":"14:25","break1":"12:40","break2":"15:46","shiftHr":8,"shiftMin":0},{"date":"2023-09-15","clockIn":"07:53","clockOut":"13:57","lunchOut":"11:23","lunchIn":"12:27","break1":"11:23","break2":"11:57","shiftHr":5,"shiftMin":0},{"date":"2023-09-18","clockIn":"08:27","clockOut":"17:18","lunchOut":"13:07","lunchIn":"13:58","break1":"11:57","break2":"15:18","shiftHr":8,"shiftMin":0},{"date":"2023-09-19","clockIn":"08:20","clockOut":"16:20","break1":"11:50","break2":"14:20","shiftHr":8,"shiftMin":0},{"date":"2023-09-20","clockIn":"08:14","clockOut":"16:14","break1":"11:44","break2":"14:14","shiftHr":8,"shiftMin":0},{"date":"2023-09-21","clockIn":"07:34","clockOut":"15:34","break1":"11:04","break2":"13:34","shiftHr":8,"shiftMin":0},{"date":"2023-09-22","clockIn":"07:50","clockOut":"15:50","break1":"11:20","break2":"13:50","shiftHr":8,"shiftMin":0},{"date":"2023-09-25","clockIn":"07:58","clockOut":"15:58","break1":"11:28","break2":"13:58","shiftHr":8,"shiftMin":0},{"date":"2023-09-26","clockIn":"07:55","clockOut":"16:27","lunchOut":"11:55","lunchIn":"12:27","break1":"11:25","break2":"14:27","shiftHr":8,"shiftMin":0},{"date":"2023-09-27","clockIn":"07:36","clockOut":"15:36","break1":"11:06","break2":"13:36","shiftHr":8,"shiftMin":0},{"date":"2023-09-28","clockIn":"07:57","clockOut":"15:57","break1":"11:27","break2":"13:57","shiftHr":8,"shiftMin":0},{"date":"2023-09-29","clockIn":"08:15","clockOut":"16:15","break1":"11:45","break2":"14:15","shiftHr":8,"shiftMin":0},{"date":"2023-10-02","clockIn":"08:22","clockOut":"16:22","break1":"11:52","break2":"14:22","shiftHr":8,"shiftMin":0},{"date":"2023-10-03","clockIn":"08:37","clockOut":"17:21","lunchOut":"10:16","lunchIn":"11:00","break1":"12:07","break2":"15:21","shiftHr":8,"shiftMin":0},{"date":"2023-10-04","clockIn":"08:02","clockOut":"17:02","lunchOut":"09:46","lunchIn":"10:46","break1":"11:32","break2":"15:02","shiftHr":8,"shiftMin":0},{"date":"2023-10-05","clockIn":"08:25","clockOut":"16:25","break1":"11:55","break2":"14:25","shiftHr":8,"shiftMin":0},{"date":"2023-10-06","clockIn":"08:25","clockOut":"16:25","break1":"11:55","break2":"14:25","shiftHr":8,"shiftMin":0},{"date":"2023-10-09","clockIn":"07:58","clockOut":"16:28","lunchOut":"13:28","lunchIn":"13:58","break1":"11:28","break2":"14:28","shiftHr":8,"shiftMin":0},{"date":"2023-10-10","clockIn":"08:47","clockOut":"16:47","break1":"12:17","break2":"14:47","shiftHr":8,"shiftMin":0},{"date":"2023-10-11","clockIn":"08:11","clockOut":"16:11","break1":"11:41","break2":"14:11","shiftHr":8,"shiftMin":0},{"date":"2023-10-12","clockIn":"08:19","clockOut":"16:19","break1":"11:49","break2":"14:19","shiftHr":8,"shiftMin":0},{"date":"2023-10-13","clockIn":"08:35","clockOut":"16:35","break1":"12:05","break2":"14:35","shiftHr":8,"shiftMin":0},{"date":"2023-10-16","clockIn":"08:48","clockOut":"16:48","break1":"12:18","break2":"14:48","shiftHr":8,"shiftMin":0},{"date":"2023-10-17","clockIn":"08:38","clockOut":"16:38","break1":"12:08","break2":"14:38","shiftHr":8,"shiftMin":0},{"date":"2023-10-18","clockIn":"08:13","clockOut":"16:13","break1":"11:43","break2":"14:13","shiftHr":8,"shiftMin":0},{"date":"2023-10-19","clockIn":"08:20","clockOut":"15:20","break1":"11:50","break2":"13:20","shiftHr":7,"shiftMin":0},{"date":"2023-10-20","clockIn":"08:10","clockOut":"17:10","break1":"11:40","break2":"15:10","shiftHr":9,"shiftMin":0},{"date":"2023-10-23","clockIn":"08:46","clockOut":"16:46","break1":"12:16","break2":"14:46","shiftHr":8,"shiftMin":0},{"date":"2023-10-24","clockIn":"08:43","clockOut":"16:43","break1":"12:13","break2":"14:43","shiftHr":8,"shiftMin":0},{"date":"2023-10-25","clockIn":"08:21","clockOut":"16:21","break1":"11:51","break2":"14:21","shiftHr":8,"shiftMin":0},{"date":"2023-10-26","clockIn":"08:06","clockOut":"16:06","break1":"11:36","break2":"14:06","shiftHr":8,"shiftMin":0},{"date":"2023-10-27","clockIn":"08:04","clockOut":"16:04","break1":"11:34","break2":"14:04","shiftHr":8,"shiftMin":0},{"date":"2023-10-30","clockIn":"08:24","clockOut":"16:24","break1":"11:54","break2":"14:24","shiftHr":8,"shiftMin":0},{"date":"2023-10-31","clockIn":"08:22","clockOut":"16:51","lunchOut":"11:43","lunchIn":"12:12","break1":"11:52","break2":"14:51","shiftHr":8,"shiftMin":0},{"date":"2023-11-01","clockIn":"08:15","clockOut":"16:15","break1":"11:45","break2":"14:15","shiftHr":8,"shiftMin":0},{"date":"2023-11-02","clockIn":"08:06","clockOut":"16:06","break1":"11:36","break2":"14:06","shiftHr":8,"shiftMin":0},{"date":"2023-11-03","clockIn":"08:16","clockOut":"16:47","lunchOut":"12:00","lunchIn":"12:31","break1":"11:46","break2":"14:47","shiftHr":8,"shiftMin":0},{"date":"2023-11-06","clockIn":"07:31","clockOut":"15:31","break1":"11:01","break2":"13:31","shiftHr":8,"shiftMin":0},{"date":"2023-11-07","clockIn":"07:50","clockOut":"15:50","break1":"11:20","break2":"13:50","shiftHr":8,"shiftMin":0},{"date":"2023-11-08","clockIn":"07:49","clockOut":"16:46","lunchOut":"10:12","lunchIn":"11:09","break1":"11:19","break2":"14:46","shiftHr":8,"shiftMin":0},{"date":"2023-11-09","clockIn":"07:54","clockOut":"15:54","break1":"11:24","break2":"13:54","shiftHr":8,"shiftMin":0},{"date":"2023-11-10","clockIn":"07:43","clockOut":"15:43","break1":"11:13","break2":"13:43","shiftHr":8,"shiftMin":0},{"date":"2023-11-13","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2023-11-14","clockIn":"08:16","clockOut":"16:16","break1":"11:46","break2":"14:16","shiftHr":8,"shiftMin":0},{"date":"2023-11-15","clockIn":"08:40","clockOut":"16:40","break1":"12:10","break2":"14:40","shiftHr":8,"shiftMin":0},{"date":"2023-11-16","clockIn":"08:40","clockOut":"16:40","break1":"12:10","break2":"14:40","shiftHr":8,"shiftMin":0},{"date":"2023-11-17","clockIn":"08:44","clockOut":"11:54","break1":"12:14","break2":"09:54","shiftHr":3,"shiftMin":10},{"date":"2023-11-20","clockIn":"08:13","clockOut":"16:13","break1":"11:43","break2":"14:13","shiftHr":8,"shiftMin":0},{"date":"2023-11-21","clockIn":"08:22","clockOut":"16:22","break1":"11:52","break2":"14:22","shiftHr":8,"shiftMin":0},{"date":"2023-11-22","clockIn":"08:16","clockOut":"16:16","break1":"11:46","break2":"14:16","shiftHr":8,"shiftMin":0},{"date":"2023-11-23","shiftHr":8,"shiftMin":0,"note":"HOLIDAY"},{"date":"2023-11-24","shiftHr":8,"shiftMin":0,"note":"HOLIDAY"},{"date":"2023-11-27","clockIn":"08:27","clockOut":"16:27","break1":"11:57","break2":"14:27","shiftHr":8,"shiftMin":0},{"date":"2023-11-28","clockIn":"06:32","clockOut":"14:32","break1":"10:02","break2":"12:32","shiftHr":8,"shiftMin":0},{"date":"2023-11-29","clockIn":"08:05","clockOut":"16:05","break1":"11:35","break2":"14:05","shiftHr":8,"shiftMin":0},{"date":"2023-11-30","clockIn":"08:34","clockOut":"17:05","lunchOut":"10:20","lunchIn":"10:51","break1":"12:04","break2":"15:05","shiftHr":8,"shiftMin":0},{"date":"2023-12-01","clockIn":"07:44","clockOut":"15:44","break1":"11:14","break2":"13:44","shiftHr":8,"shiftMin":0},{"date":"2023-12-04","clockIn":"08:20","clockOut":"16:20","break1":"11:50","break2":"14:20","shiftHr":8,"shiftMin":0},{"date":"2023-12-05","clockIn":"08:09","clockOut":"16:09","break1":"11:39","break2":"14:09","shiftHr":8,"shiftMin":0},{"date":"2023-12-06","clockIn":"07:48","clockOut":"15:48","break1":"11:18","break2":"13:48","shiftHr":8,"shiftMin":0},{"date":"2023-12-07","clockIn":"08:02","clockOut":"16:02","break1":"11:32","break2":"14:02","shiftHr":8,"shiftMin":0},{"date":"2023-12-08","clockIn":"08:43","clockOut":"16:43","break1":"12:13","break2":"14:43","shiftHr":8,"shiftMin":0},{"date":"2023-12-11","clockIn":"07:59","clockOut":"15:59","break1":"11:29","break2":"13:59","shiftHr":8,"shiftMin":0},{"date":"2023-12-12","clockIn":"07:44","clockOut":"15:44","break1":"11:14","break2":"13:44","shiftHr":8,"shiftMin":0},{"date":"2023-12-13","clockIn":"07:39","clockOut":"16:02","lunchOut":"08:18","lunchIn":"08:41","break1":"11:09","break2":"14:02","shiftHr":8,"shiftMin":0},{"date":"2023-12-14","clockIn":"07:45","clockOut":"15:45","break1":"11:15","break2":"13:45","shiftHr":8,"shiftMin":0},{"date":"2023-12-15","clockIn":"08:25","clockOut":"16:25","break1":"11:55","break2":"14:25","shiftHr":8,"shiftMin":0},{"date":"2023-12-18","clockIn":"07:39","clockOut":"15:39","break1":"11:09","break2":"13:39","shiftHr":8,"shiftMin":0},{"date":"2023-12-19","clockIn":"08:04","clockOut":"16:04","break1":"11:34","break2":"14:04","shiftHr":8,"shiftMin":0},{"date":"2023-12-20","clockIn":"08:32","clockOut":"16:32","break1":"12:02","break2":"14:32","shiftHr":8,"shiftMin":0},{"date":"2023-12-21","clockIn":"08:20","clockOut":"16:20","break1":"11:50","break2":"14:20","shiftHr":8,"shiftMin":0},{"date":"2023-12-22","clockIn":"08:36","clockOut":"16:36","break1":"12:06","break2":"14:36","shiftHr":8,"shiftMin":0},{"date":"2023-12-25","shiftHr":0,"shiftMin":0,"note":"HOLIDAY"},{"date":"2023-12-26","shiftHr":0,"shiftMin":0,"note":"HOLIDAY"},{"date":"2023-12-27","clockIn":"08:21","clockOut":"16:21","break1":"11:51","break2":"14:21","shiftHr":8,"shiftMin":0},{"date":"2023-12-28","clockIn":"08:25","clockOut":"16:25","break1":"11:55","break2":"14:25","shiftHr":8,"shiftMin":0},{"date":"2023-12-29","clockIn":"08:20","clockOut":"16:20","break1":"11:50","break2":"14:20","shiftHr":8,"shiftMin":0},{"date":"2024-01-01","shiftHr":8,"shiftMin":0,"note":"HOLIDAY"},{"date":"2024-01-02","clockIn":"08:20","clockOut":"16:20","break1":"11:50","break2":"14:20","shiftHr":8,"shiftMin":0},{"date":"2024-01-03","clockIn":"08:34","clockOut":"16:34","break1":"12:04","break2":"14:34","shiftHr":8,"shiftMin":0},{"date":"2024-01-04","clockIn":"06:56","clockOut":"08:56","break1":"10:26","break2":"06:56","shiftHr":2,"shiftMin":0},{"date":"2024-01-05","clockIn":"08:22","clockOut":"16:22","break1":"11:52","break2":"14:22","shiftHr":8,"shiftMin":0},{"date":"2024-01-08","clockIn":"08:20","clockOut":"16:20","break1":"11:50","break2":"14:20","shiftHr":8,"shiftMin":0},{"date":"2024-01-09","clockIn":"08:33","clockOut":"16:33","break1":"12:03","break2":"14:33","shiftHr":8,"shiftMin":0},{"date":"2024-01-10","clockIn":"08:02","clockOut":"16:02","break1":"11:32","break2":"14:02","shiftHr":8,"shiftMin":0},{"date":"2024-01-11","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2024-01-12","clockIn":"08:18","clockOut":"16:18","break1":"11:48","break2":"14:18","shiftHr":8,"shiftMin":0},{"date":"2024-01-15","shiftHr":8,"shiftMin":0,"note":"HOLIDAY"},{"date":"2024-01-16","clockIn":"07:58","clockOut":"15:58","break1":"11:28","break2":"13:58","shiftHr":8,"shiftMin":0},{"date":"2024-01-17","clockIn":"08:26","clockOut":"16:26","break1":"11:56","break2":"14:26","shiftHr":8,"shiftMin":0},{"date":"2024-01-18","clockIn":"07:57","clockOut":"15:57","break1":"11:27","break2":"13:57","shiftHr":8,"shiftMin":0},{"date":"2024-01-19","clockIn":"08:09","clockOut":"16:09","break1":"11:39","break2":"14:09","shiftHr":8,"shiftMin":0},{"date":"2024-01-22","clockIn":"08:25","clockOut":"16:25","break1":"11:55","break2":"14:25","shiftHr":8,"shiftMin":0},{"date":"2024-01-23","clockIn":"08:17","clockOut":"16:17","break1":"11:47","break2":"14:17","shiftHr":8,"shiftMin":0},{"date":"2024-01-24","clockIn":"08:08","clockOut":"16:08","break1":"11:38","break2":"14:08","shiftHr":8,"shiftMin":0},{"date":"2024-01-25","clockIn":"07:41","clockOut":"15:41","break1":"11:11","break2":"13:41","shiftHr":8,"shiftMin":0},{"date":"2024-01-26","clockIn":"08:18","clockOut":"16:18","break1":"11:48","break2":"14:18","shiftHr":8,"shiftMin":0},{"date":"2024-01-29","clockIn":"08:19","clockOut":"16:19","break1":"11:49","break2":"14:19","shiftHr":8,"shiftMin":0},{"date":"2024-01-30","clockIn":"08:00","clockOut":"16:00","break1":"11:30","break2":"14:00","shiftHr":8,"shiftMin":0},{"date":"2024-01-31","clockIn":"07:58","clockOut":"15:58","break1":"11:28","break2":"13:58","shiftHr":8,"shiftMin":0},{"date":"2024-02-01","clockIn":"07:35","clockOut":"15:35","break1":"11:05","break2":"13:35","shiftHr":8,"shiftMin":0},{"date":"2024-02-02","clockIn":"07:46","clockOut":"15:46","break1":"11:16","break2":"13:46","shiftHr":8,"shiftMin":0},{"date":"2024-02-05","clockIn":"08:44","clockOut":"16:44","break1":"12:14","break2":"14:44","shiftHr":8,"shiftMin":0},{"date":"2024-02-06","clockIn":"07:58","clockOut":"15:58","break1":"11:28","break2":"13:58","shiftHr":8,"shiftMin":0},{"date":"2024-02-07","clockIn":"07:21","clockOut":"15:21","break1":"10:51","break2":"13:21","shiftHr":8,"shiftMin":0},{"date":"2024-02-08","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2024-02-09","clockIn":"07:47","clockOut":"15:47","break1":"11:17","break2":"13:47","shiftHr":8,"shiftMin":0},{"date":"2024-02-12","clockIn":"08:28","clockOut":"16:28","break1":"11:58","break2":"14:28","shiftHr":8,"shiftMin":0},{"date":"2024-02-13","clockIn":"08:12","clockOut":"16:12","break1":"11:42","break2":"14:12","shiftHr":8,"shiftMin":0},{"date":"2024-02-14","clockIn":"08:10","clockOut":"16:10","break1":"11:40","break2":"14:10","shiftHr":8,"shiftMin":0},{"date":"2024-02-15","clockIn":"08:09","clockOut":"12:09","break1":"11:39","break2":"10:09","shiftHr":4,"shiftMin":0},{"date":"2024-02-16","clockIn":"08:08","clockOut":"16:08","break1":"11:38","break2":"14:08","shiftHr":8,"shiftMin":0},{"date":"2024-02-19","clockIn":"08:05","clockOut":"16:05","break1":"11:35","break2":"14:05","shiftHr":8,"shiftMin":0},{"date":"2024-02-20","clockIn":"08:13","clockOut":"16:13","break1":"11:43","break2":"14:13","shiftHr":8,"shiftMin":0},{"date":"2024-02-21","clockIn":"07:35","clockOut":"15:35","break1":"11:05","break2":"13:35","shiftHr":8,"shiftMin":0},{"date":"2024-02-22","clockIn":"07:54","clockOut":"15:54","break1":"11:24","break2":"13:54","shiftHr":8,"shiftMin":0},{"date":"2024-02-23","clockIn":"08:16","clockOut":"16:16","break1":"11:46","break2":"14:16","shiftHr":8,"shiftMin":0},{"date":"2024-02-26","clockIn":"08:14","clockOut":"16:14","break1":"11:44","break2":"14:14","shiftHr":8,"shiftMin":0},{"date":"2024-02-27","clockIn":"08:11","clockOut":"16:11","break1":"11:41","break2":"14:11","shiftHr":8,"shiftMin":0},{"date":"2024-02-28","clockIn":"08:17","clockOut":"16:17","break1":"11:47","break2":"14:17","shiftHr":8,"shiftMin":0},{"date":"2024-02-29","clockIn":"08:25","clockOut":"16:25","break1":"11:55","break2":"14:25","shiftHr":8,"shiftMin":0},{"date":"2024-03-01","clockIn":"07:50","clockOut":"15:50","break1":"11:20","break2":"13:50","shiftHr":8,"shiftMin":0},{"date":"2024-03-04","clockIn":"08:29","clockOut":"16:29","break1":"11:59","break2":"14:29","shiftHr":8,"shiftMin":0},{"date":"2024-03-05","clockIn":"08:24","clockOut":"16:24","break1":"11:54","break2":"14:24","shiftHr":8,"shiftMin":0},{"date":"2024-03-06","clockIn":"07:47","clockOut":"15:47","break1":"11:17","break2":"13:47","shiftHr":8,"shiftMin":0},{"date":"2024-03-07","clockIn":"07:51","clockOut":"15:51","break1":"11:21","break2":"13:51","shiftHr":8,"shiftMin":0},{"date":"2024-03-08","clockIn":"08:28","clockOut":"16:28","break1":"11:58","break2":"14:28","shiftHr":8,"shiftMin":0},{"date":"2024-03-11","clockIn":"08:45","clockOut":"16:45","break1":"12:15","break2":"14:45","shiftHr":8,"shiftMin":0},{"date":"2024-03-12","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2024-03-13","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2024-03-14","clockIn":"08:20","clockOut":"16:20","break1":"11:50","break2":"14:20","shiftHr":8,"shiftMin":0},{"date":"2024-03-15","clockIn":"08:14","clockOut":"16:14","break1":"11:44","break2":"14:14","shiftHr":8,"shiftMin":0},{"date":"2024-03-18","clockIn":"08:22","clockOut":"09:54","break1":"11:52","break2":"07:54","shiftHr":1,"shiftMin":32},{"date":"2024-03-19","clockIn":"08:22","clockOut":"16:22","break1":"11:52","break2":"14:22","shiftHr":8,"shiftMin":0},{"date":"2024-03-20","clockIn":"08:35","clockOut":"16:35","break1":"12:05","break2":"14:35","shiftHr":8,"shiftMin":0},{"date":"2024-03-21","clockIn":"08:14","clockOut":"16:14","break1":"11:44","break2":"14:14","shiftHr":8,"shiftMin":0},{"date":"2024-03-22","clockIn":"08:25","clockOut":"16:25","break1":"11:55","break2":"14:25","shiftHr":8,"shiftMin":0},{"date":"2024-03-25","clockIn":"08:33","clockOut":"16:33","break1":"12:03","break2":"14:33","shiftHr":8,"shiftMin":0},{"date":"2024-03-26","clockIn":"08:37","clockOut":"16:37","break1":"12:07","break2":"14:37","shiftHr":8,"shiftMin":0},{"date":"2024-03-27","clockIn":"08:32","clockOut":"16:32","break1":"12:02","break2":"14:32","shiftHr":8,"shiftMin":0},{"date":"2024-03-28","clockIn":"08:22","clockOut":"16:22","break1":"11:52","break2":"14:22","shiftHr":8,"shiftMin":0},{"date":"2024-03-29","shiftHr":8,"shiftMin":0,"note":"HOLIDAY"},{"date":"2024-04-01","clockIn":"08:22","clockOut":"16:22","break1":"11:52","break2":"14:22","shiftHr":8,"shiftMin":0},{"date":"2024-04-02","clockIn":"08:23","clockOut":"16:23","break1":"11:53","break2":"14:23","shiftHr":8,"shiftMin":0},{"date":"2024-04-03","clockIn":"08:05","clockOut":"16:05","break1":"11:35","break2":"14:05","shiftHr":8,"shiftMin":0},{"date":"2024-04-04","clockIn":"07:46","clockOut":"15:46","break1":"11:16","break2":"13:46","shiftHr":8,"shiftMin":0},{"date":"2024-04-05","clockIn":"07:52","clockOut":"15:52","break1":"11:22","break2":"13:52","shiftHr":8,"shiftMin":0},{"date":"2024-04-08","clockIn":"07:41","clockOut":"15:41","break1":"11:11","break2":"13:41","shiftHr":8,"shiftMin":0},{"date":"2024-04-09","clockIn":"07:54","clockOut":"15:54","break1":"11:24","break2":"13:54","shiftHr":8,"shiftMin":0},{"date":"2024-04-10","clockIn":"07:24","clockOut":"15:24","break1":"10:54","break2":"13:24","shiftHr":8,"shiftMin":0},{"date":"2024-04-11","clockIn":"07:20","clockOut":"15:20","break1":"10:50","break2":"13:20","shiftHr":8,"shiftMin":0},{"date":"2024-04-12","clockIn":"07:51","clockOut":"15:51","break1":"11:21","break2":"13:51","shiftHr":8,"shiftMin":0},{"date":"2024-04-15","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2024-04-16","clockIn":"07:56","clockOut":"15:56","break1":"11:26","break2":"13:56","shiftHr":8,"shiftMin":0},{"date":"2024-04-17","clockIn":"08:07","clockOut":"16:07","break1":"11:37","break2":"14:07","shiftHr":8,"shiftMin":0},{"date":"2024-04-18","clockIn":"07:23","clockOut":"15:23","break1":"10:53","break2":"13:23","shiftHr":8,"shiftMin":0},{"date":"2024-04-19","clockIn":"07:41","clockOut":"15:41","break1":"11:11","break2":"13:41","shiftHr":8,"shiftMin":0},{"date":"2024-04-22","clockIn":"08:28","clockOut":"16:28","break1":"11:58","break2":"14:28","shiftHr":8,"shiftMin":0},{"date":"2024-04-23","clockIn":"08:23","clockOut":"16:23","break1":"11:53","break2":"14:23","shiftHr":8,"shiftMin":0},{"date":"2024-04-24","clockIn":"07:27","clockOut":"10:49","break1":"10:57","break2":"08:49","shiftHr":3,"shiftMin":22},{"date":"2024-04-25","clockIn":"07:55","clockOut":"15:55","break1":"11:25","break2":"13:55","shiftHr":8,"shiftMin":0},{"date":"2024-04-26","clockIn":"07:18","clockOut":"15:18","break1":"10:48","break2":"13:18","shiftHr":8,"shiftMin":0},{"date":"2024-04-29","clockIn":"08:16","clockOut":"16:16","break1":"11:46","break2":"14:16","shiftHr":8,"shiftMin":0},{"date":"2024-04-30","clockIn":"07:55","clockOut":"15:55","break1":"11:25","break2":"13:55","shiftHr":8,"shiftMin":0},{"date":"2024-05-01","clockIn":"07:57","clockOut":"15:57","break1":"11:27","break2":"13:57","shiftHr":8,"shiftMin":0},{"date":"2024-05-02","clockIn":"07:58","clockOut":"15:58","break1":"11:28","break2":"13:58","shiftHr":8,"shiftMin":0},{"date":"2024-05-03","clockIn":"07:56","clockOut":"15:56","break1":"11:26","break2":"13:56","shiftHr":8,"shiftMin":0},{"date":"2024-05-06","clockIn":"08:05","clockOut":"16:05","break1":"11:35","break2":"14:05","shiftHr":8,"shiftMin":0},{"date":"2024-05-07","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2024-05-08","clockIn":"08:00","clockOut":"16:00","break1":"11:30","break2":"14:00","shiftHr":8,"shiftMin":0},{"date":"2024-05-09","clockIn":"08:20","clockOut":"16:20","break1":"11:50","break2":"14:20","shiftHr":8,"shiftMin":0},{"date":"2024-05-10","clockIn":"08:04","clockOut":"16:04","break1":"11:34","break2":"14:04","shiftHr":8,"shiftMin":0},{"date":"2024-05-13","clockIn":"08:21","clockOut":"16:21","break1":"11:51","break2":"14:21","shiftHr":8,"shiftMin":0},{"date":"2024-05-14","clockIn":"08:10","clockOut":"16:10","break1":"11:40","break2":"14:10","shiftHr":8,"shiftMin":0},{"date":"2024-05-15","clockIn":"08:06","clockOut":"16:06","break1":"11:36","break2":"14:06","shiftHr":8,"shiftMin":0},{"date":"2024-05-16","clockIn":"08:05","clockOut":"16:05","break1":"11:35","break2":"14:05","shiftHr":8,"shiftMin":0},{"date":"2024-05-17","clockIn":"07:12","clockOut":"15:12","break1":"10:42","break2":"13:12","shiftHr":8,"shiftMin":0},{"date":"2024-05-20","clockIn":"08:05","clockOut":"16:05","break1":"11:35","break2":"14:05","shiftHr":8,"shiftMin":0},{"date":"2024-05-21","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2024-05-22","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2024-05-23","clockIn":"07:43","clockOut":"15:43","break1":"11:13","break2":"13:43","shiftHr":8,"shiftMin":0},{"date":"2024-05-24","clockIn":"07:17","clockOut":"15:17","break1":"10:47","break2":"13:17","shiftHr":8,"shiftMin":0},{"date":"2024-05-27","shiftHr":8,"shiftMin":0,"note":"HOLIDAY"},{"date":"2024-05-28","clockIn":"06:53","clockOut":"14:53","break1":"10:23","break2":"12:53","shiftHr":8,"shiftMin":0},{"date":"2024-05-29","clockIn":"07:51","clockOut":"15:51","break1":"11:21","break2":"13:51","shiftHr":8,"shiftMin":0},{"date":"2024-05-30","clockIn":"08:09","clockOut":"12:09","break1":"11:39","break2":"10:09","shiftHr":4,"shiftMin":0},{"date":"2024-05-31","clockIn":"08:25","clockOut":"16:25","break1":"11:55","break2":"14:25","shiftHr":8,"shiftMin":0},{"date":"2024-06-03","clockIn":"08:14","clockOut":"16:14","break1":"11:44","break2":"14:14","shiftHr":8,"shiftMin":0},{"date":"2024-06-04","clockIn":"08:01","clockOut":"16:01","break1":"11:31","break2":"14:01","shiftHr":8,"shiftMin":0},{"date":"2024-06-05","clockIn":"08:06","clockOut":"16:06","break1":"11:36","break2":"14:06","shiftHr":8,"shiftMin":0},{"date":"2024-06-06","clockIn":"08:18","clockOut":"16:18","break1":"11:48","break2":"14:18","shiftHr":8,"shiftMin":0},{"date":"2024-06-07","clockIn":"08:12","clockOut":"16:12","break1":"11:42","break2":"14:12","shiftHr":8,"shiftMin":0},{"date":"2024-06-10","clockIn":"07:52","clockOut":"15:52","break1":"11:22","break2":"13:52","shiftHr":8,"shiftMin":0},{"date":"2024-06-11","clockIn":"08:13","clockOut":"16:13","break1":"11:43","break2":"14:13","shiftHr":8,"shiftMin":0},{"date":"2024-06-12","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2024-06-13","clockIn":"07:45","clockOut":"15:45","break1":"11:15","break2":"13:45","shiftHr":8,"shiftMin":0},{"date":"2024-06-14","clockIn":"07:50","clockOut":"15:50","break1":"11:20","break2":"13:50","shiftHr":8,"shiftMin":0},{"date":"2024-06-17","clockIn":"07:49","clockOut":"15:49","break1":"11:19","break2":"13:49","shiftHr":8,"shiftMin":0},{"date":"2024-06-18","clockIn":"06:46","clockOut":"14:46","break1":"10:16","break2":"12:46","shiftHr":8,"shiftMin":0},{"date":"2024-06-19","clockIn":"07:01","clockOut":"15:01","break1":"10:31","break2":"13:01","shiftHr":8,"shiftMin":0},{"date":"2024-06-20","clockIn":"07:50","clockOut":"15:50","break1":"11:20","break2":"13:50","shiftHr":8,"shiftMin":0},{"date":"2024-06-21","clockIn":"07:14","clockOut":"15:14","break1":"10:44","break2":"13:14","shiftHr":8,"shiftMin":0},{"date":"2024-06-24","clockIn":"08:08","clockOut":"16:08","break1":"11:38","break2":"14:08","shiftHr":8,"shiftMin":0},{"date":"2024-06-25","clockIn":"08:14","clockOut":"12:14","break1":"11:44","break2":"10:14","shiftHr":4,"shiftMin":0},{"date":"2024-06-26","clockIn":"07:58","clockOut":"15:58","break1":"11:28","break2":"13:58","shiftHr":8,"shiftMin":0},{"date":"2024-06-27","clockIn":"08:05","clockOut":"16:05","break1":"11:35","break2":"14:05","shiftHr":8,"shiftMin":0},{"date":"2024-06-28","clockIn":"08:15","clockOut":"16:15","break1":"11:45","break2":"14:15","shiftHr":8,"shiftMin":0},{"date":"2024-07-01","clockIn":"08:04","clockOut":"16:04","break1":"11:34","break2":"14:04","shiftHr":8,"shiftMin":0},{"date":"2024-07-02","clockIn":"08:07","clockOut":"16:07","break1":"11:37","break2":"14:07","shiftHr":8,"shiftMin":0},{"date":"2024-07-03","clockIn":"08:21","clockOut":"16:21","break1":"11:51","break2":"14:21","shiftHr":8,"shiftMin":0},{"date":"2024-07-04","shiftHr":8,"shiftMin":0,"note":"HOLIDAY"},{"date":"2024-07-05","clockIn":"06:57","clockOut":"10:57","break1":"10:27","break2":"08:57","shiftHr":4,"shiftMin":0},{"date":"2024-07-08","clockIn":"08:47","clockOut":"16:47","break1":"12:17","break2":"14:47","shiftHr":8,"shiftMin":0},{"date":"2024-07-09","clockIn":"08:00","clockOut":"16:00","break1":"11:30","break2":"14:00","shiftHr":8,"shiftMin":0},{"date":"2024-07-10","clockIn":"08:09","clockOut":"16:09","break1":"11:39","break2":"14:09","shiftHr":8,"shiftMin":0},{"date":"2024-07-11","clockIn":"08:07","clockOut":"16:07","break1":"11:37","break2":"14:07","shiftHr":8,"shiftMin":0},{"date":"2024-07-12","clockIn":"08:20","clockOut":"16:20","break1":"11:50","break2":"14:20","shiftHr":8,"shiftMin":0},{"date":"2024-07-15","clockIn":"08:32","clockOut":"16:32","break1":"12:02","break2":"14:32","shiftHr":8,"shiftMin":0},{"date":"2024-07-16","clockIn":"06:55","clockOut":"14:55","break1":"10:25","break2":"12:55","shiftHr":8,"shiftMin":0},{"date":"2024-07-17","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2024-07-18","clockIn":"08:20","clockOut":"16:20","break1":"12:05","break2":"14:14","shiftHr":8,"shiftMin":0},{"date":"2024-07-19","clockIn":"08:19","clockOut":"16:19","break1":"11:49","break2":"14:19","shiftHr":8,"shiftMin":0},{"date":"2024-07-22","clockIn":"08:36","clockOut":"16:36","break1":"12:06","break2":"14:36","shiftHr":8,"shiftMin":0},{"date":"2024-07-23","clockIn":"08:19","clockOut":"16:19","break1":"12:19","break2":"14:19","shiftHr":8,"shiftMin":0},{"date":"2024-07-24","clockIn":"08:31","clockOut":"16:56","break1":"12:01","break2":"14:56","shiftHr":8,"shiftMin":25},{"date":"2024-07-25","clockIn":"08:28","clockOut":"16:28","break1":"12:13","break2":"14:28","shiftHr":8,"shiftMin":0},{"date":"2024-07-26","clockIn":"08:26","clockOut":"16:26","break1":"12:26","break2":"14:26","shiftHr":8,"shiftMin":0},{"date":"2024-07-29","clockIn":"08:26","clockOut":"16:26","break1":"12:26","break2":"14:26","shiftHr":8,"shiftMin":0},{"date":"2024-07-30","clockIn":"07:44","clockOut":"15:44","break1":"11:44","break2":"13:44","shiftHr":8,"shiftMin":0},{"date":"2024-07-31","clockIn":"08:29","clockOut":"12:29","break1":"10:29","break2":"10:29","shiftHr":4,"shiftMin":0},{"date":"2024-08-01","clockIn":"07:55","clockOut":"15:55","break1":"11:55","break2":"13:55","shiftHr":8,"shiftMin":0},{"date":"2024-08-02","clockIn":"08:36","clockOut":"16:36","break1":"12:56","break2":"14:36","shiftHr":8,"shiftMin":0},{"date":"2024-08-05","clockIn":"08:04","clockOut":"16:04","break1":"12:04","break2":"14:04","shiftHr":8,"shiftMin":0},{"date":"2024-08-06","clockIn":"08:34","clockOut":"16:34","break1":"12:34","break2":"14:34","shiftHr":8,"shiftMin":0},{"date":"2024-08-07","clockIn":"08:26","clockOut":"16:26","break1":"12:26","break2":"14:26","shiftHr":8,"shiftMin":0},{"date":"2024-08-08","clockIn":"08:28","clockOut":"16:28","break1":"12:28","break2":"14:28","shiftHr":8,"shiftMin":0},{"date":"2024-08-09","clockIn":"08:48","clockOut":"16:48","break1":"12:48","break2":"14:48","shiftHr":8,"shiftMin":0},{"date":"2024-08-12","clockIn":"08:38","clockOut":"16:38","break1":"12:38","break2":"14:38","shiftHr":8,"shiftMin":0},{"date":"2024-08-13","clockIn":"08:07","clockOut":"16:07","break1":"12:07","break2":"14:07","shiftHr":8,"shiftMin":0},{"date":"2024-08-14","clockIn":"08:34","clockOut":"16:34","break1":"12:34","break2":"14:34","shiftHr":8,"shiftMin":0},{"date":"2024-08-15","clockIn":"08:38","clockOut":"12:38","break1":"11:38","break2":"10:38","shiftHr":4,"shiftMin":0},{"date":"2024-08-16","clockIn":"08:43","clockOut":"16:43","break1":"12:43","break2":"14:43","shiftHr":8,"shiftMin":0},{"date":"2024-08-19","clockIn":"08:50","clockOut":"16:50","break1":"12:50","break2":"14:50","shiftHr":8,"shiftMin":0},{"date":"2024-08-20","clockIn":"08:00","clockOut":"16:00","break1":"12:00","break2":"14:00","shiftHr":8,"shiftMin":0},{"date":"2024-08-21","clockIn":"08:28","clockOut":"16:28","break1":"12:28","break2":"14:28","shiftHr":8,"shiftMin":0},{"date":"2024-08-22","clockIn":"08:18","clockOut":"16:18","break1":"12:18","break2":"14:18","shiftHr":8,"shiftMin":0},{"date":"2024-08-23","clockIn":"08:25","clockOut":"16:25","break1":"11:25","break2":"14:25","shiftHr":8,"shiftMin":0},{"date":"2024-08-26","clockIn":"08:40","clockOut":"16:40","break1":"10:40","break2":"14:40","shiftHr":8,"shiftMin":0},{"date":"2024-08-27","clockIn":"08:07","clockOut":"16:07","break1":"12:07","break2":"14:07","shiftHr":8,"shiftMin":0},{"date":"2024-08-28","clockIn":"08:44","clockOut":"16:44","break1":"12:04","break2":"14:44","shiftHr":8,"shiftMin":0},{"date":"2024-08-29","clockIn":"09:04","clockOut":"17:04","break1":"13:04","break2":"15:04","shiftHr":8,"shiftMin":0},{"date":"2024-08-30","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2024-09-02","shiftHr":8,"shiftMin":0,"note":"HOLIDAY"},{"date":"2024-09-03","clockIn":"08:59","clockOut":"16:59","break1":"12:14","break2":"14:59","shiftHr":8,"shiftMin":0},{"date":"2024-09-04","clockIn":"08:34","clockOut":"16:34","break1":"12:04","break2":"14:34","shiftHr":8,"shiftMin":0},{"date":"2024-09-05","clockIn":"08:50","clockOut":"16:50","break1":"12:35","break2":"14:50","shiftHr":8,"shiftMin":0},{"date":"2024-09-06","clockIn":"08:47","clockOut":"12:47","break1":"10:47","shiftHr":4,"shiftMin":0},{"date":"2024-09-09","clockIn":"08:46","clockOut":"16:46","break1":"12:01","break2":"14:46","shiftHr":8,"shiftMin":0},{"date":"2024-09-10","clockIn":"08:38","clockOut":"16:38","break1":"11:53","break2":"14:38","shiftHr":8,"shiftMin":0},{"date":"2024-09-11","clockIn":"08:40","clockOut":"16:40","break1":"12:10","break2":"14:40","shiftHr":8,"shiftMin":0},{"date":"2024-09-12","clockIn":"08:26","clockOut":"16:26","break1":"12:11","break2":"14:26","shiftHr":8,"shiftMin":0},{"date":"2024-09-13","clockIn":"08:56","clockOut":"16:56","break1":"12:56","break2":"14:56","shiftHr":8,"shiftMin":0},{"date":"2024-09-16","clockIn":"08:52","clockOut":"16:52","break1":"11:52","break2":"14:52","shiftHr":8,"shiftMin":0},{"date":"2024-09-17","clockIn":"08:45","clockOut":"16:45","break1":"12:00","break2":"14:45","shiftHr":8,"shiftMin":0},{"date":"2024-09-18","clockIn":"08:47","clockOut":"16:47","break1":"12:17","break2":"14:47","shiftHr":8,"shiftMin":0},{"date":"2024-09-19","clockIn":"08:51","clockOut":"16:51","break1":"14:06","break2":"15:21","shiftHr":8,"shiftMin":0},{"date":"2024-09-20","clockIn":"08:48","clockOut":"12:48","break1":"11:48","shiftHr":4,"shiftMin":0},{"date":"2024-09-23","clockIn":"08:58","clockOut":"16:58","break1":"11:58","break2":"14:58","shiftHr":8,"shiftMin":0},{"date":"2024-09-24","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2024-09-25","clockIn":"08:53","clockOut":"16:53","break1":"12:23","break2":"14:53","shiftHr":8,"shiftMin":0},{"date":"2024-09-26","clockIn":"08:41","clockOut":"16:41","break1":"11:41","break2":"14:41","shiftHr":8,"shiftMin":0},{"date":"2024-09-27","clockIn":"08:35","clockOut":"16:35","break1":"12:35","break2":"14:35","shiftHr":8,"shiftMin":0},{"date":"2024-09-30","clockIn":"09:00","clockOut":"17:00","break1":"12:00","break2":"15:00","shiftHr":8,"shiftMin":0},{"date":"2024-10-01","clockIn":"08:42","clockOut":"16:42","break1":"11:57","break2":"14:42","shiftHr":8,"shiftMin":0},{"date":"2024-10-02","clockIn":"08:49","clockOut":"16:49","break1":"12:19","break2":"14:49","shiftHr":8,"shiftMin":0},{"date":"2024-10-03","clockIn":"07:44","clockOut":"15:47","break1":"11:29","break2":"13:47","shiftHr":8,"shiftMin":3},{"date":"2024-10-04","clockIn":"07:47","clockOut":"15:47","break1":"11:47","break2":"13:47","shiftHr":8,"shiftMin":0},{"date":"2024-10-07","clockIn":"08:43","clockOut":"16:43","break1":"11:43","break2":"14:43","shiftHr":8,"shiftMin":0},{"date":"2024-10-08","clockIn":"08:47","clockOut":"16:47","break1":"12:02","break2":"14:17","shiftHr":8,"shiftMin":0},{"date":"2024-10-09","clockIn":"09:00","clockOut":"17:00","break1":"12:30","break2":"15:00","shiftHr":8,"shiftMin":0},{"date":"2024-10-10","clockIn":"08:55","clockOut":"16:55","break1":"12:40","break2":"14:55","shiftHr":8,"shiftMin":0},{"date":"2024-10-11","clockIn":"08:55","clockOut":"16:55","break1":"12:55","break2":"14:55","shiftHr":8,"shiftMin":0},{"date":"2024-10-14","clockIn":"08:49","clockOut":"16:49","break1":"11:49","break2":"14:49","shiftHr":8,"shiftMin":0},{"date":"2024-10-15","clockIn":"08:47","clockOut":"16:47","break1":"12:02","break2":"14:47","shiftHr":8,"shiftMin":0},{"date":"2024-10-16","clockIn":"08:40","clockOut":"16:40","break1":"12:10","break2":"14:40","shiftHr":8,"shiftMin":0},{"date":"2024-10-17","clockIn":"08:28","clockOut":"16:28","break1":"12:13","break2":"14:28","shiftHr":8,"shiftMin":0},{"date":"2024-10-18","clockIn":"08:50","clockOut":"16:50","break1":"12:50","break2":"14:50","shiftHr":8,"shiftMin":0},{"date":"2024-10-21","clockIn":"08:54","clockOut":"16:54","break1":"11:54","break2":"14:54","shiftHr":8,"shiftMin":0},{"date":"2024-10-22","shiftHr":8,"shiftMin":0,"note":"SICK"},{"date":"2024-10-23","clockIn":"08:57","clockOut":"16:57","break1":"12:27","break2":"14:57","shiftHr":8,"shiftMin":0},{"date":"2024-10-24","clockIn":"08:36","clockOut":"16:36","break1":"12:36","break2":"14:36","shiftHr":8,"shiftMin":0},{"date":"2024-10-25","clockIn":"08:38","clockOut":"16:38","break1":"12:38","break2":"14:38","shiftHr":8,"shiftMin":0},{"date":"2024-10-28","clockIn":"08:50","clockOut":"16:50","break1":"11:50","break2":"14:50","shiftHr":8,"shiftMin":0},{"date":"2024-10-29","clockIn":"08:52","clockOut":"16:52","break1":"12:07","break2":"14:52","shiftHr":8,"shiftMin":0},{"date":"2024-10-30","clockIn":"08:47","clockOut":"16:47","break1":"12:17","break2":"14:47","shiftHr":8,"shiftMin":0},{"date":"2024-10-31","clockIn":"08:52","clockOut":"16:52","break1":"12:10","break2":"14:45","shiftHr":8,"shiftMin":0},{"date":"2024-11-01","clockIn":"08:45","clockOut":"16:45","break1":"12:45","break2":"14:45","shiftHr":8,"shiftMin":0},{"date":"2024-11-04","clockIn":"08:11","clockOut":"16:35","lunchOut":"10:59","lunchIn":"11:23","break1":"11:11","break2":"14:35","shiftHr":8,"shiftMin":0},{"date":"2024-11-05","clockIn":"08:34","clockOut":"16:34","break1":"11:49","break2":"14:34","shiftHr":8,"shiftMin":0},{"date":"2024-11-06","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2024-11-07","clockIn":"08:44","clockOut":"16:44","break1":"12:29","break2":"14:44","shiftHr":8,"shiftMin":0},{"date":"2024-11-08","clockIn":"08:38","clockOut":"17:00","lunchOut":"14:54","lunchIn":"15:16","break1":"12:38","break2":"15:00","shiftHr":8,"shiftMin":0},{"date":"2024-11-11","clockIn":"08:50","clockOut":"16:50","break1":"12:50","break2":"14:50","shiftHr":8,"shiftMin":0},{"date":"2024-11-12","clockIn":"08:44","clockOut":"16:44","break1":"12:44","break2":"14:44","shiftHr":8,"shiftMin":0},{"date":"2024-11-13","clockIn":"08:35","clockOut":"16:35","break1":"12:35","break2":"14:35","shiftHr":8,"shiftMin":0},{"date":"2024-11-14","clockIn":"07:24","clockOut":"15:24","break1":"11:24","break2":"13:24","shiftHr":8,"shiftMin":0},{"date":"2024-11-15","clockIn":"08:28","clockOut":"16:28","break1":"12:20","break2":"14:28","shiftHr":8,"shiftMin":0},{"date":"2024-11-18","clockIn":"08:49","clockOut":"16:49","break1":"12:49","break2":"14:49","shiftHr":8,"shiftMin":0},{"date":"2024-11-19","clockIn":"08:55","clockOut":"17:14","lunchOut":"11:48","lunchIn":"12:07","break1":"12:55","break2":"15:14","shiftHr":8,"shiftMin":0},{"date":"2024-11-20","clockIn":"08:47","clockOut":"17:02","lunchOut":"10:57","lunchIn":"11:12","break1":"12:47","break2":"15:02","shiftHr":8,"shiftMin":0},{"date":"2024-11-21","clockIn":"08:30","clockOut":"16:30","break1":"12:30","break2":"14:30","shiftHr":8,"shiftMin":0},{"date":"2024-11-22","clockIn":"08:30","clockOut":"16:30","break1":"12:30","break2":"14:30","shiftHr":8,"shiftMin":0},{"date":"2024-11-25","clockIn":"08:35","clockOut":"16:35","break1":"12:35","break2":"14:35","shiftHr":8,"shiftMin":0},{"date":"2024-11-26","clockIn":"08:30","clockOut":"16:30","break1":"12:30","break2":"14:30","shiftHr":8,"shiftMin":0},{"date":"2024-11-27","clockIn":"08:10","clockOut":"16:10","break1":"12:10","break2":"14:10","shiftHr":8,"shiftMin":0},{"date":"2024-11-28","shiftHr":8,"shiftMin":0,"note":"HOLIDAY"},{"date":"2024-11-29","shiftHr":8,"shiftMin":0,"note":"HOLIDAY"},{"date":"2024-12-02","clockIn":"08:29","clockOut":"16:29","break1":"12:29","break2":"14:29","shiftHr":8,"shiftMin":0},{"date":"2024-12-03","clockIn":"08:44","clockOut":"16:44","break1":"12:44","break2":"14:44","shiftHr":8,"shiftMin":0},{"date":"2024-12-04","clockIn":"07:54","clockOut":"16:18","break1":"11:54","break2":"14:18","shiftHr":8,"shiftMin":24},{"date":"2024-12-05","clockIn":"08:40","clockOut":"16:40","break1":"12:40","break2":"14:40","shiftHr":8,"shiftMin":0},{"date":"2024-12-06","clockIn":"08:44","clockOut":"15:26","break1":"12:44","break2":"14:11","shiftHr":8,"shiftMin":-78},{"date":"2024-12-09","clockIn":"08:45","clockOut":"16:45","break1":"12:45","break2":"14:45","shiftHr":8,"shiftMin":0},{"date":"2024-12-10","clockIn":"08:39","clockOut":"16:39","break1":"12:39","break2":"14:39","shiftHr":8,"shiftMin":0},{"date":"2024-12-11","clockIn":"08:50","clockOut":"16:50","break1":"12:50","break2":"14:50","shiftHr":8,"shiftMin":0},{"date":"2024-12-12","clockIn":"08:53","clockOut":"16:53","break1":"12:53","break2":"14:53","shiftHr":8,"shiftMin":0},{"date":"2024-12-13","clockIn":"08:41","clockOut":"16:41","break1":"12:41","break2":"14:41","shiftHr":8,"shiftMin":0},{"date":"2024-12-16","clockIn":"08:25","clockOut":"16:25","break1":"12:25","break2":"14:25","shiftHr":8,"shiftMin":0},{"date":"2024-12-17","clockIn":"08:42","clockOut":"16:42","break1":"12:42","break2":"14:42","shiftHr":8,"shiftMin":0},{"date":"2024-12-18","clockIn":"08:48","clockOut":"16:48","break1":"12:48","break2":"14:48","shiftHr":8,"shiftMin":0},{"date":"2024-12-19","clockIn":"08:51","clockOut":"16:51","break1":"12:51","break2":"14:51","shiftHr":8,"shiftMin":0},{"date":"2024-12-20","clockIn":"08:48","clockOut":"16:48","break1":"12:48","break2":"14:48","shiftHr":8,"shiftMin":0},{"date":"2024-12-23","clockIn":"08:28","clockOut":"16:40","break1":"12:28","break2":"14:40","shiftHr":8,"shiftMin":12},{"date":"2024-12-24","shiftHr":8,"shiftMin":0,"note":"HOLIDAY"},{"date":"2024-12-25","shiftHr":8,"shiftMin":0,"note":"HOLIDAY"},{"date":"2024-12-26","clockIn":"08:33","clockOut":"16:33","break1":"12:33","break2":"14:33","shiftHr":8,"shiftMin":0},{"date":"2024-12-27","clockIn":"08:24","clockOut":"16:24","break1":"12:24","break2":"14:24","shiftHr":8,"shiftMin":0},{"date":"2024-12-30","clockIn":"08:40","clockOut":"16:40","break1":"12:40","break2":"14:40","shiftHr":8,"shiftMin":0},{"date":"2024-12-31","clockIn":"08:29","clockOut":"16:29","break1":"12:29","break2":"14:29","shiftHr":8,"shiftMin":0},{"date":"2025-01-01","shiftHr":8,"shiftMin":0,"note":"HOLIDAY"},{"date":"2025-01-02","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2025-01-03","clockIn":"08:29","clockOut":"16:29","break1":"12:29","break2":"14:29","shiftHr":8,"shiftMin":0},{"date":"2025-01-06","clockIn":"09:00","clockOut":"17:00","break1":"12:45","break2":"15:00","shiftHr":8,"shiftMin":0},{"date":"2025-01-07","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2025-01-08","clockIn":"09:03","clockOut":"17:03","break1":"13:03","break2":"15:03","shiftHr":8,"shiftMin":0},{"date":"2025-01-09","clockIn":"07:45","clockOut":"15:45","break1":"11:45","break2":"13:45","shiftHr":8,"shiftMin":0},{"date":"2025-01-10","clockIn":"08:24","clockOut":"16:24","break1":"12:24","break2":"14:24","shiftHr":8,"shiftMin":0},{"date":"2025-01-13","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2025-01-14","clockIn":"08:26","clockOut":"16:26","break1":"12:26","break2":"14:26","shiftHr":8,"shiftMin":0},{"date":"2025-01-15","clockIn":"08:49","clockOut":"16:49","break1":"12:49","break2":"14:49","shiftHr":8,"shiftMin":0},{"date":"2025-01-16","clockIn":"08:45","clockOut":"16:45","break1":"12:45","break2":"14:45","shiftHr":8,"shiftMin":0},{"date":"2025-01-17","clockIn":"08:42","clockOut":"16:42","break1":"12:42","break2":"14:42","shiftHr":8,"shiftMin":0},{"date":"2025-01-20","shiftHr":8,"shiftMin":0,"note":"HOLIDAY"},{"date":"2025-01-21","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2025-01-22","clockIn":"08:44","clockOut":"16:44","break1":"12:44","break2":"14:44","shiftHr":8,"shiftMin":0},{"date":"2025-01-23","clockIn":"08:43","clockOut":"16:43","break1":"12:43","break2":"14:43","shiftHr":8,"shiftMin":0},{"date":"2025-01-24","clockIn":"08:44","clockOut":"11:04","break1":"08:44","break2":"11:04","shiftHr":2,"shiftMin":20},{"date":"2025-01-27","clockIn":"08:52","clockOut":"16:52","break1":"11:52","break2":"14:52","shiftHr":8,"shiftMin":0},{"date":"2025-01-28","clockIn":"08:47","clockOut":"16:47","break1":"12:17","break2":"14:47","shiftHr":8,"shiftMin":0},{"date":"2025-01-29","clockIn":"08:23","clockOut":"16:23","break1":"12:23","break2":"14:23","shiftHr":8,"shiftMin":0},{"date":"2025-01-30","clockIn":"08:43","clockOut":"16:43","break1":"12:43","break2":"14:43","shiftHr":8,"shiftMin":0},{"date":"2025-01-31","clockIn":"08:30","clockOut":"16:30","break1":"12:30","break2":"14:30","shiftHr":8,"shiftMin":0},{"date":"2025-02-03","clockIn":"08:27","clockOut":"16:27","break1":"11:27","break2":"14:27","shiftHr":8,"shiftMin":0},{"date":"2025-02-04","clockIn":"08:33","clockOut":"16:33","break1":"12:03","break2":"14:33","shiftHr":8,"shiftMin":0},{"date":"2025-02-05","clockIn":"08:33","clockOut":"16:33","break1":"12:33","break2":"14:33","shiftHr":8,"shiftMin":0},{"date":"2025-02-06","clockIn":"08:40","clockOut":"14:40","break1":"12:40","break2":"13:40","shiftHr":6,"shiftMin":0},{"date":"2025-02-07","clockIn":"08:51","clockOut":"16:51","break1":"12:51","break2":"14:51","shiftHr":8,"shiftMin":0},{"date":"2025-02-10","clockIn":"08:55","clockOut":"16:55","break1":"11:55","break2":"14:55","shiftHr":8,"shiftMin":0},{"date":"2025-02-11","clockIn":"08:50","clockOut":"16:50","break1":"12:20","break2":"14:50","shiftHr":8,"shiftMin":0},{"date":"2025-02-12","clockIn":"08:27","clockOut":"16:27","break1":"12:27","break2":"14:27","shiftHr":8,"shiftMin":0},{"date":"2025-02-13","clockIn":"07:59","clockOut":"15:59","break1":"11:59","break2":"13:59","shiftHr":8,"shiftMin":0},{"date":"2025-02-14","clockIn":"08:34","clockOut":"16:34","break1":"12:34","break2":"14:34","shiftHr":8,"shiftMin":0},{"date":"2025-02-17","clockIn":"08:37","clockOut":"16:37","break1":"11:37","break2":"14:37","shiftHr":8,"shiftMin":0},{"date":"2025-02-18","clockIn":"08:53","clockOut":"16:53","break1":"12:23","break2":"14:53","shiftHr":8,"shiftMin":0},{"date":"2025-02-19","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2025-02-20","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2025-02-21","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2025-02-24","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2025-02-25","clockIn":"08:40","clockOut":"16:40","break1":"12:10","break2":"14:40","shiftHr":8,"shiftMin":0},{"date":"2025-02-26","clockIn":"08:41","clockOut":"16:41","break1":"12:10","break2":"14:41","shiftHr":8,"shiftMin":0},{"date":"2025-02-27","clockIn":"08:46","clockOut":"16:46","break1":"12:46","break2":"14:46","shiftHr":8,"shiftMin":0},{"date":"2025-02-28","clockIn":"08:44","clockOut":"16:44","break1":"12:44","break2":"14:44","shiftHr":8,"shiftMin":0},{"date":"2025-03-03","clockIn":"08:31","clockOut":"16:31","break1":"11:31","break2":"14:31","shiftHr":8,"shiftMin":0},{"date":"2025-03-04","clockIn":"08:54","clockOut":"16:54","break1":"12:24","break2":"14:54","shiftHr":8,"shiftMin":0},{"date":"2025-03-05","clockIn":"08:22","clockOut":"16:22","break1":"12:22","break2":"14:22","shiftHr":8,"shiftMin":0},{"date":"2025-03-06","clockIn":"08:50","clockOut":"16:50","break1":"12:50","break2":"14:50","shiftHr":8,"shiftMin":0},{"date":"2025-03-07","clockIn":"08:52","clockOut":"16:52","break1":"12:52","break2":"14:52","shiftHr":8,"shiftMin":0},{"date":"2025-03-10","clockIn":"08:50","clockOut":"12:50","break1":"11:50","break2":"11:50","shiftHr":4,"shiftMin":0},{"date":"2025-03-11","clockIn":"08:48","clockOut":"16:48","break1":"12:18","break2":"14:48","shiftHr":8,"shiftMin":0},{"date":"2025-03-12","clockIn":"08:50","clockOut":"16:50","break1":"12:50","break2":"14:50","shiftHr":8,"shiftMin":0},{"date":"2025-03-13","clockIn":"08:45","clockOut":"16:45","break1":"12:45","break2":"14:45","shiftHr":8,"shiftMin":0},{"date":"2025-03-14","clockIn":"08:37","clockOut":"16:37","break1":"12:37","break2":"14:37","shiftHr":8,"shiftMin":0},{"date":"2025-03-17","clockIn":"08:55","clockOut":"17:15","lunchOut":"09:55","lunchIn":"10:15","break1":"11:55","break2":"15:15","shiftHr":8,"shiftMin":0},{"date":"2025-03-18","clockIn":"08:42","clockOut":"16:42","break1":"12:12","break2":"14:42","shiftHr":8,"shiftMin":0},{"date":"2025-03-19","clockIn":"08:55","clockOut":"16:55","break1":"12:55","break2":"14:55","shiftHr":8,"shiftMin":0},{"date":"2025-03-20","clockIn":"07:43","clockOut":"15:43","break1":"11:43","break2":"13:43","shiftHr":8,"shiftMin":0},{"date":"2025-03-21","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2025-03-24","clockIn":"08:31","clockOut":"16:31","break1":"11:45","break2":"14:31","shiftHr":8,"shiftMin":0},{"date":"2025-03-25","clockIn":"08:43","clockOut":"16:43","break1":"12:13","break2":"14:43","shiftHr":8,"shiftMin":0},{"date":"2025-03-26","clockIn":"08:51","clockOut":"16:52","break1":"12:51","break2":"14:52","shiftHr":8,"shiftMin":1},{"date":"2025-03-27","clockIn":"08:20","clockOut":"16:20","break1":"12:20","break2":"14:20","shiftHr":8,"shiftMin":0},{"date":"2025-03-28","clockIn":"08:38","clockOut":"16:38","break1":"12:18","break2":"14:38","shiftHr":8,"shiftMin":0},{"date":"2025-03-31","clockIn":"08:25","clockOut":"16:25","break1":"11:25","break2":"14:25","shiftHr":8,"shiftMin":0},{"date":"2025-04-01","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2025-04-02","clockIn":"08:42","clockOut":"16:42","break1":"12:42","break2":"14:42","shiftHr":8,"shiftMin":0},{"date":"2025-04-03","clockIn":"08:57","clockOut":"16:57","break1":"12:57","break2":"14:57","shiftHr":8,"shiftMin":0},{"date":"2025-04-04","clockIn":"08:47","clockOut":"16:47","break1":"12:47","break2":"14:47","shiftHr":8,"shiftMin":0},{"date":"2025-04-07","clockIn":"08:45","clockOut":"16:45","break1":"11:45","break2":"14:45","shiftHr":8,"shiftMin":0},{"date":"2025-04-08","clockIn":"07:57","clockOut":"16:18","break1":"11:27","break2":"14:18","shiftHr":8,"shiftMin":21},{"date":"2025-04-09","clockIn":"07:58","clockOut":"13:00","break1":"11:58","break2":"11:00","shiftHr":5,"shiftMin":2},{"date":"2025-04-10","clockIn":"08:50","clockOut":"16:50","break1":"12:50","break2":"14:50","shiftHr":8,"shiftMin":0},{"date":"2025-04-11","clockIn":"08:50","clockOut":"16:50","break1":"11:30","break2":"15:50","shiftHr":8,"shiftMin":0},{"date":"2025-04-14","clockIn":"06:57","clockOut":"14:57","break1":"09:57","break2":"12:57","shiftHr":8,"shiftMin":0},{"date":"2025-04-15","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2025-04-16","clockIn":"08:50","clockOut":"16:50","break1":"11:50","break2":"14:50","shiftHr":8,"shiftMin":0},{"date":"2025-04-17","clockIn":"08:40","clockOut":"16:40","break1":"11:40","break2":"16:00","shiftHr":8,"shiftMin":0},{"date":"2025-04-18","shiftHr":8,"shiftMin":0,"note":"HOLIDAY"},{"date":"2025-04-21","clockIn":"08:47","clockOut":"16:47","break1":"11:47","break2":"14:47","shiftHr":8,"shiftMin":0},{"date":"2025-04-22","clockIn":"08:32","clockOut":"16:32","break1":"11:32","break2":"14:32","shiftHr":8,"shiftMin":0},{"date":"2025-04-23","clockIn":"08:47","clockOut":"16:47","break1":"11:47","break2":"14:47","shiftHr":8,"shiftMin":0},{"date":"2025-04-24","clockIn":"08:43","clockOut":"16:44","break1":"11:43","break2":"14:44","shiftHr":8,"shiftMin":1},{"date":"2025-04-25","clockIn":"08:53","clockOut":"16:53","break1":"11:53","break2":"14:53","shiftHr":8,"shiftMin":0},{"date":"2025-04-28","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2025-04-29","clockIn":"08:56","clockOut":"16:56","break1":"11:56","break2":"14:56","shiftHr":8,"shiftMin":0},{"date":"2025-04-30","clockIn":"08:42","clockOut":"16:42","break1":"11:42","break2":"14:42","shiftHr":8,"shiftMin":0},{"date":"2025-05-01","clockIn":"07:09","clockOut":"15:09","break1":"10:09","break2":"13:09","shiftHr":8,"shiftMin":0},{"date":"2025-05-02","clockIn":"08:47","clockOut":"16:47","break1":"11:47","break2":"14:47","shiftHr":8,"shiftMin":0},{"date":"2025-05-05","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2025-05-06","clockIn":"08:33","clockOut":"16:33","break1":"12:03","break2":"14:33","shiftHr":8,"shiftMin":0},{"date":"2025-05-07","clockIn":"08:36","clockOut":"16:36","break1":"11:36","break2":"14:36","shiftHr":8,"shiftMin":0},{"date":"2025-05-08","clockIn":"08:38","clockOut":"16:38","break1":"11:38","break2":"14:38","shiftHr":8,"shiftMin":0},{"date":"2025-05-09","clockIn":"08:41","clockOut":"16:41","break1":"12:41","break2":"14:41","shiftHr":8,"shiftMin":0},{"date":"2025-05-12","clockIn":"08:36","clockOut":"16:36","break1":"11:36","break2":"14:36","shiftHr":8,"shiftMin":0},{"date":"2025-05-13","clockIn":"08:46","clockOut":"16:46","break1":"12:16","break2":"14:46","shiftHr":8,"shiftMin":0},{"date":"2025-05-14","clockIn":"08:51","clockOut":"16:51","break1":"11:51","break2":"14:51","shiftHr":8,"shiftMin":0},{"date":"2025-05-15","clockIn":"08:42","clockOut":"16:42","break1":"11:42","break2":"14:42","shiftHr":8,"shiftMin":0},{"date":"2025-05-16","clockIn":"08:48","clockOut":"16:48","break1":"11:48","break2":"14:48","shiftHr":8,"shiftMin":0},{"date":"2025-05-19","clockIn":"08:47","clockOut":"16:47","break1":"11:47","break2":"14:47","shiftHr":8,"shiftMin":0},{"date":"2025-05-20","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2025-05-21","clockIn":"08:50","clockOut":"16:50","break1":"11:50","break2":"14:50","shiftHr":8,"shiftMin":0},{"date":"2025-05-22","clockIn":"08:45","clockOut":"16:45","break1":"11:45","break2":"14:45","shiftHr":8,"shiftMin":0},{"date":"2025-05-23","clockIn":"08:44","clockOut":"16:44","break1":"11:44","break2":"14:44","shiftHr":8,"shiftMin":0},{"date":"2025-05-26","shiftHr":8,"shiftMin":0,"note":"HOLIDAY"},{"date":"2025-05-27","clockIn":"08:41","clockOut":"16:41","break1":"11:41","break2":"14:41","shiftHr":8,"shiftMin":0},{"date":"2025-05-28","clockIn":"08:49","clockOut":"16:49","break1":"11:49","break2":"14:49","shiftHr":8,"shiftMin":0},{"date":"2025-05-29","clockIn":"08:37","clockOut":"16:37","break1":"11:37","break2":"14:37","shiftHr":8,"shiftMin":0},{"date":"2025-05-30","clockIn":"08:48","clockOut":"12:48","break1":"11:48","break2":"10:48","shiftHr":4,"shiftMin":0},{"date":"2025-06-02","clockIn":"08:40","clockOut":"16:41","break1":"11:40","break2":"14:41","shiftHr":8,"shiftMin":1},{"date":"2025-06-03","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2025-06-04","clockIn":"08:49","clockOut":"16:49","break1":"11:49","break2":"14:49","shiftHr":8,"shiftMin":0},{"date":"2025-06-05","clockIn":"08:47","clockOut":"16:47","break1":"11:47","break2":"14:47","shiftHr":8,"shiftMin":0},{"date":"2025-06-06","clockIn":"08:57","clockOut":"16:57","break1":"11:57","break2":"14:57","shiftHr":8,"shiftMin":0},{"date":"2025-06-09","clockIn":"08:50","clockOut":"10:20","break1":"11:50","break2":"08:20","shiftHr":1,"shiftMin":30},{"date":"2025-06-10","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2025-06-11","clockIn":"08:34","clockOut":"16:34","break1":"11:34","break2":"14:34","shiftHr":8,"shiftMin":0},{"date":"2025-06-12","clockIn":"08:48","clockOut":"16:48","break1":"11:48","break2":"14:48","shiftHr":8,"shiftMin":0},{"date":"2025-06-13","clockIn":"08:46","clockOut":"16:46","break1":"11:46","break2":"14:46","shiftHr":8,"shiftMin":0},{"date":"2025-06-16","clockIn":"08:50","clockOut":"16:50","break1":"11:50","break2":"14:50","shiftHr":8,"shiftMin":0},{"date":"2025-06-17","clockIn":"08:47","clockOut":"09:47","break1":"11:47","break2":"07:47","shiftHr":1,"shiftMin":0},{"date":"2025-06-18","clockIn":"08:50","clockOut":"16:50","break1":"11:50","break2":"14:50","shiftHr":8,"shiftMin":0},{"date":"2025-06-19","clockIn":"08:48","clockOut":"16:48","break1":"11:48","break2":"14:48","shiftHr":8,"shiftMin":0},{"date":"2025-06-20","clockIn":"08:46","clockOut":"16:46","break1":"11:46","break2":"14:46","shiftHr":8,"shiftMin":0},{"date":"2025-06-23","clockIn":"08:52","clockOut":"16:52","break1":"11:52","break2":"14:52","shiftHr":8,"shiftMin":0},{"date":"2025-06-24","clockIn":"08:47","clockOut":"16:47","break1":"11:47","break2":"14:47","shiftHr":8,"shiftMin":0},{"date":"2025-06-25","shiftHr":8,"shiftMin":0,"note":"PTO/pto"},{"date":"2025-06-26","clockIn":"08:40","clockOut":"16:40","break1":"11:40","break2":"14:40","shiftHr":8,"shiftMin":0},{"date":"2025-06-27","clockIn":"08:48","clockOut":"16:48","break1":"11:48","break2":"14:48","shiftHr":8,"shiftMin":0},{"date":"2025-06-30","clockIn":"08:55","clockOut":"16:55","break1":"11:55","break2":"14:55","shiftHr":8,"shiftMin":0},{"date":"2025-07-01","clockIn":"08:45","clockOut":"16:45","break1":"11:45","break2":"14:45","shiftHr":8,"shiftMin":0},{"date":"2025-07-02","clockIn":"08:41","clockOut":"16:41","break1":"11:41","break2":"14:41","shiftHr":8,"shiftMin":0},{"date":"2025-07-03","clockIn":"08:45","clockOut":"17:05","lunchOut":"12:01","lunchIn":"12:21","break1":"11:45","break2":"15:05","shiftHr":8,"shiftMin":0},{"date":"2025-07-04","shiftHr":8,"shiftMin":0,"note":"HOLIDAY"},{"date":"2025-07-07","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2025-07-08","clockIn":"08:18","clockOut":"16:18","break1":"11:18","break2":"14:18","shiftHr":8,"shiftMin":0},{"date":"2025-07-09","clockIn":"08:25","clockOut":"16:25","break1":"11:25","break2":"14:25","shiftHr":8,"shiftMin":0},{"date":"2025-07-10","clockIn":"08:20","clockOut":"16:20","break1":"11:20","break2":"14:20","shiftHr":8,"shiftMin":0},{"date":"2025-07-11","clockIn":"08:33","clockOut":"16:33","break1":"11:33","break2":"14:33","shiftHr":8,"shiftMin":0},{"date":"2025-07-14","clockIn":"08:37","clockOut":"16:37","break1":"11:37","break2":"14:37","shiftHr":8,"shiftMin":0},{"date":"2025-07-15","clockIn":"08:31","clockOut":"16:31","break1":"11:31","break2":"14:31","shiftHr":8,"shiftMin":0},{"date":"2025-07-16","clockIn":"07:52","clockOut":"11:52","break1":"10:52","break2":"09:52","shiftHr":4,"shiftMin":0},{"date":"2025-07-17","clockIn":"08:38","clockOut":"16:38","break1":"11:38","break2":"14:38","shiftHr":8,"shiftMin":0},{"date":"2025-07-18","clockIn":"08:44","clockOut":"16:44","break1":"11:44","break2":"14:44","shiftHr":8,"shiftMin":0},{"date":"2025-07-21","clockIn":"08:42","clockOut":"16:42","break1":"11:42","break2":"14:42","shiftHr":8,"shiftMin":0},{"date":"2025-07-22","clockIn":"08:41","clockOut":"16:41","break1":"11:41","break2":"14:41","shiftHr":8,"shiftMin":0},{"date":"2025-07-23","clockIn":"08:39","clockOut":"16:39","break1":"11:39","break2":"14:39","shiftHr":8,"shiftMin":0},{"date":"2025-07-24","clockIn":"08:43","clockOut":"16:43","break1":"11:43","break2":"14:43","shiftHr":8,"shiftMin":0},{"date":"2025-07-25","clockIn":"08:31","clockOut":"16:31","break1":"11:31","break2":"14:31","shiftHr":8,"shiftMin":0},{"date":"2025-07-28","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2025-07-29","clockIn":"08:44","clockOut":"16:44","break1":"11:44","break2":"14:44","shiftHr":8,"shiftMin":0},{"date":"2025-07-30","clockIn":"08:40","clockOut":"16:44","break1":"11:40","break2":"14:44","shiftHr":8,"shiftMin":4},{"date":"2025-07-31","clockIn":"08:41","clockOut":"16:41","break1":"11:41","break2":"14:41","shiftHr":8,"shiftMin":0},{"date":"2025-08-01","clockIn":"08:50","clockOut":"16:50","break1":"11:50","break2":"14:50","shiftHr":8,"shiftMin":0},{"date":"2025-08-04","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2025-08-05","clockIn":"08:54","clockOut":"16:54","break1":"11:54","break2":"14:54","shiftHr":8,"shiftMin":0},{"date":"2025-08-06","clockIn":"08:42","clockOut":"16:42","break1":"11:42","break2":"14:42","shiftHr":8,"shiftMin":0},{"date":"2025-08-07","clockIn":"08:50","clockOut":"16:50","break1":"11:50","break2":"14:50","shiftHr":8,"shiftMin":0},{"date":"2025-08-08","clockIn":"08:47","clockOut":"16:47","break1":"11:47","break2":"14:47","shiftHr":8,"shiftMin":0},{"date":"2025-08-11","clockIn":"08:52","clockOut":"16:52","break1":"12:52","break2":"14:52","shiftHr":8,"shiftMin":0},{"date":"2025-08-12","clockIn":"08:42","clockOut":"16:42","break1":"12:42","break2":"14:42","shiftHr":8,"shiftMin":0},{"date":"2025-08-13","clockIn":"08:16","clockOut":"16:16","break1":"12:16","break2":"14:16","shiftHr":8,"shiftMin":0},{"date":"2025-08-14","clockIn":"08:34","clockOut":"16:34","break1":"12:34","break2":"14:34","shiftHr":8,"shiftMin":0},{"date":"2025-08-15","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2025-08-18","clockIn":"08:53","clockOut":"16:53","break1":"12:53","break2":"14:53","shiftHr":8,"shiftMin":0},{"date":"2025-08-19","clockIn":"08:48","clockOut":"16:48","break1":"12:48","break2":"14:48","shiftHr":8,"shiftMin":0},{"date":"2025-08-20","clockIn":"08:49","clockOut":"16:49","break1":"12:49","break2":"14:49","shiftHr":8,"shiftMin":0},{"date":"2025-08-21","clockIn":"07:11","clockOut":"16:03","lunchOut":"12:23","lunchIn":"13:15","break1":"11:11","break2":"14:03","shiftHr":8,"shiftMin":0},{"date":"2025-08-22","shiftHr":8,"shiftMin":0,"note":"HOLIDAY"},{"date":"2025-08-25","clockIn":"08:39","clockOut":"16:39","break1":"12:39","break2":"14:39","shiftHr":8,"shiftMin":0},{"date":"2025-08-26","clockIn":"08:48","clockOut":"16:48","break1":"12:48","break2":"14:48","shiftHr":8,"shiftMin":0},{"date":"2025-08-27","clockIn":"08:42","clockOut":"16:42","break1":"12:42","break2":"14:42","shiftHr":8,"shiftMin":0},{"date":"2025-08-28","clockIn":"08:54","clockOut":"16:54","break1":"12:54","break2":"14:54","shiftHr":8,"shiftMin":0},{"date":"2025-08-29","clockIn":"08:29","clockOut":"16:29","break1":"12:29","break2":"14:29","shiftHr":8,"shiftMin":0},{"date":"2025-09-01","shiftHr":8,"shiftMin":0,"note":"HOLIDAY"},{"date":"2025-09-02","clockIn":"08:58","clockOut":"16:58","break1":"12:58","break2":"14:58","shiftHr":8,"shiftMin":0},{"date":"2025-09-03","clockIn":"08:45","clockOut":"16:45","break1":"12:45","break2":"14:45","shiftHr":8,"shiftMin":0},{"date":"2025-09-04","clockIn":"08:49","clockOut":"16:49","break1":"12:49","break2":"14:49","shiftHr":8,"shiftMin":0},{"date":"2025-09-05","clockIn":"08:49","clockOut":"16:49","break1":"12:49","break2":"14:49","shiftHr":8,"shiftMin":0},{"date":"2025-09-08","clockIn":"08:54","clockOut":"14:54","break1":"12:54","break2":"12:54","shiftHr":6,"shiftMin":0},{"date":"2025-09-09","clockIn":"08:46","clockOut":"16:46","break1":"12:46","break2":"14:46","shiftHr":8,"shiftMin":0},{"date":"2025-09-10","clockIn":"08:58","clockOut":"16:58","break1":"12:58","break2":"14:58","shiftHr":8,"shiftMin":0},{"date":"2025-09-11","clockIn":"08:46","clockOut":"16:46","break1":"12:46","break2":"14:46","shiftHr":8,"shiftMin":0},{"date":"2025-09-12","clockIn":"08:52","clockOut":"16:52","break1":"12:52","break2":"14:52","shiftHr":8,"shiftMin":0},{"date":"2025-09-15","clockIn":"08:48","clockOut":"16:48","break1":"12:48","break2":"14:48","shiftHr":8,"shiftMin":0},{"date":"2025-09-16","clockIn":"08:54","clockOut":"16:54","break1":"12:54","break2":"14:54","shiftHr":8,"shiftMin":0},{"date":"2025-09-17","clockIn":"08:35","clockOut":"16:35","break1":"12:35","break2":"14:35","shiftHr":8,"shiftMin":0},{"date":"2025-09-18","clockIn":"08:38","clockOut":"16:38","break1":"12:38","break2":"14:38","shiftHr":8,"shiftMin":0},{"date":"2025-09-19","clockIn":"08:40","clockOut":"16:40","break1":"12:40","break2":"14:40","shiftHr":8,"shiftMin":0},{"date":"2025-09-22","clockIn":"08:43","clockOut":"16:43","break1":"12:43","break2":"14:43","shiftHr":8,"shiftMin":0},{"date":"2025-09-23","clockIn":"08:42","clockOut":"16:42","break1":"12:42","break2":"14:42","shiftHr":8,"shiftMin":0},{"date":"2025-09-24","clockIn":"08:51","clockOut":"16:51","break1":"12:51","break2":"14:51","shiftHr":8,"shiftMin":0},{"date":"2025-09-25","clockIn":"08:30","clockOut":"16:30","break1":"12:30","break2":"14:30","shiftHr":8,"shiftMin":0},{"date":"2025-09-26","clockIn":"08:28","clockOut":"16:28","break1":"12:28","break2":"14:28","shiftHr":8,"shiftMin":0},{"date":"2025-09-29","clockIn":"08:47","clockOut":"14:47","break1":"12:47","break2":"13:47","shiftHr":6,"shiftMin":0},{"date":"2025-09-30","clockIn":"08:43","clockOut":"16:43","break1":"12:43","break2":"14:43","shiftHr":8,"shiftMin":0},{"date":"2025-10-01","clockIn":"08:44","clockOut":"16:44","break1":"12:44","break2":"14:44","shiftHr":8,"shiftMin":0},{"date":"2025-10-02","clockIn":"08:58","clockOut":"16:58","break1":"12:58","break2":"14:58","shiftHr":8,"shiftMin":0},{"date":"2025-10-03","clockIn":"08:58","clockOut":"16:58","break1":"12:58","break2":"14:58","shiftHr":8,"shiftMin":0},{"date":"2025-10-06","clockIn":"08:44","clockOut":"16:44","break1":"12:44","break2":"14:44","shiftHr":8,"shiftMin":0},{"date":"2025-10-07","clockIn":"08:45","clockOut":"10:45","break1":"12:45","break2":"08:45","shiftHr":2,"shiftMin":0},{"date":"2025-10-08","clockIn":"08:08","clockOut":"16:08","break1":"12:08","break2":"14:08","shiftHr":8,"shiftMin":0},{"date":"2025-10-09","clockIn":"08:39","clockOut":"16:39","break1":"12:39","break2":"14:39","shiftHr":8,"shiftMin":0},{"date":"2025-10-10","clockIn":"08:47","clockOut":"16:47","break1":"12:47","break2":"14:47","shiftHr":8,"shiftMin":0},{"date":"2025-10-13","clockIn":"08:51","clockOut":"16:51","break1":"12:51","break2":"14:51","shiftHr":8,"shiftMin":0},{"date":"2025-10-14","clockIn":"08:43","clockOut":"16:43","break1":"12:43","break2":"14:43","shiftHr":8,"shiftMin":0},{"date":"2025-10-15","clockIn":"07:01","clockOut":"15:01","break1":"11:01","break2":"13:01","shiftHr":8,"shiftMin":0},{"date":"2025-10-16","clockIn":"09:01","clockOut":"17:01","break1":"13:01","break2":"15:01","shiftHr":8,"shiftMin":0},{"date":"2025-10-17","clockIn":"08:58","clockOut":"16:58","break1":"11:58","break2":"14:28","shiftHr":8,"shiftMin":0},{"date":"2025-10-20","clockIn":"08:49","clockOut":"16:49","break1":"11:49","break2":"14:19","shiftHr":8,"shiftMin":0},{"date":"2025-10-21","clockIn":"08:52","clockOut":"16:52","break1":"11:52","break2":"14:22","shiftHr":8,"shiftMin":0},{"date":"2025-10-22","clockIn":"08:58","clockOut":"16:58","break1":"11:58","break2":"13:58","shiftHr":8,"shiftMin":0},{"date":"2025-10-23","clockIn":"08:28","clockOut":"16:28","break1":"11:28","break2":"13:28","shiftHr":8,"shiftMin":0},{"date":"2025-10-24","clockIn":"08:49","clockOut":"16:49","break1":"11:49","break2":"13:49","shiftHr":8,"shiftMin":0},{"date":"2025-10-27","clockIn":"08:49","clockOut":"16:49","break1":"11:49","break2":"13:49","shiftHr":8,"shiftMin":0},{"date":"2025-10-28","clockIn":"08:58","clockOut":"16:58","break1":"11:58","break2":"13:58","shiftHr":8,"shiftMin":0},{"date":"2025-10-29","clockIn":"08:54","clockOut":"16:54","break1":"11:54","break2":"13:54","shiftHr":8,"shiftMin":0},{"date":"2025-10-30","clockIn":"08:57","clockOut":"16:57","break1":"11:57","break2":"13:57","shiftHr":8,"shiftMin":0},{"date":"2025-10-31","clockIn":"08:59","clockOut":"16:59","break1":"11:59","break2":"13:59","shiftHr":8,"shiftMin":0},{"date":"2025-11-03","clockIn":"08:47","clockOut":"16:47","break1":"11:47","break2":"13:47","shiftHr":8,"shiftMin":0},{"date":"2025-11-04","clockIn":"08:40","clockOut":"16:41","break1":"11:40","break2":"13:41","shiftHr":8,"shiftMin":1},{"date":"2025-11-05","clockIn":"08:56","clockOut":"12:56","break1":"11:56","break2":"09:56","shiftHr":4,"shiftMin":0},{"date":"2025-11-06","clockIn":"07:44","clockOut":"16:44","break1":"10:44","break2":"13:44","shiftHr":9,"shiftMin":0},{"date":"2025-11-07","clockIn":"08:33","clockOut":"16:33","break1":"11:33","break2":"13:33","shiftHr":8,"shiftMin":0},{"date":"2025-11-09","clockIn":"08:06","clockOut":"14:40","lunchOut":"10:06","lunchIn":"13:40","break1":"09:36","break2":"14:40","shiftHr":3,"shiftMin":0},{"date":"2025-11-10","clockIn":"08:39","clockOut":"16:39","break1":"11:39","break2":"13:39","shiftHr":8,"shiftMin":0},{"date":"2025-11-11","clockIn":"08:49","clockOut":"16:49","break1":"11:49","break2":"13:49","shiftHr":8,"shiftMin":0},{"date":"2025-11-12","clockIn":"08:55","clockOut":"13:58","break1":"11:55","break2":"10:58","shiftHr":5,"shiftMin":3},{"date":"2025-11-13","clockIn":"08:44","clockOut":"16:46","break1":"11:44","break2":"13:46","shiftHr":8,"shiftMin":2},{"date":"2025-11-14","clockIn":"08:56","clockOut":"16:56","break1":"11:56","break2":"13:56","shiftHr":8,"shiftMin":0},{"date":"2025-11-17","clockIn":"08:52","clockOut":"16:52","break1":"11:52","break2":"13:32","shiftHr":8,"shiftMin":0},{"date":"2025-11-18","clockIn":"08:33","clockOut":"16:33","break1":"11:33","break2":"13:13","shiftHr":8,"shiftMin":0},{"date":"2025-11-19","clockIn":"08:49","clockOut":"16:49","break1":"11:49","break2":"13:29","shiftHr":8,"shiftMin":0},{"date":"2025-11-20","clockIn":"08:38","clockOut":"16:38","break1":"11:38","break2":"13:18","shiftHr":8,"shiftMin":0},{"date":"2025-11-21","clockIn":"08:45","clockOut":"16:45","break1":"11:45","break2":"13:25","shiftHr":8,"shiftMin":0},{"date":"2025-11-24","clockIn":"08:34","clockOut":"16:34","break1":"11:34","break2":"13:14","shiftHr":8,"shiftMin":0},{"date":"2025-11-25","clockIn":"07:42","clockOut":"15:42","break1":"10:42","break2":"12:22","shiftHr":8,"shiftMin":0},{"date":"2025-11-26","clockIn":"08:49","clockOut":"16:49","break1":"11:49","break2":"13:29","shiftHr":8,"shiftMin":0},{"date":"2025-11-27","shiftHr":8,"shiftMin":0,"note":"HOLIDAY"},{"date":"2025-11-28","shiftHr":8,"shiftMin":0,"note":"HOLIDAY"},{"date":"2025-12-01","clockIn":"08:53","clockOut":"16:53","break1":"11:53","break2":"13:33","shiftHr":8,"shiftMin":0},{"date":"2025-12-02","clockIn":"08:29","clockOut":"16:30","break1":"11:29","break2":"13:10","shiftHr":8,"shiftMin":1},{"date":"2025-12-04","clockIn":"08:48","clockOut":"16:48","break1":"11:48","break2":"13:28","shiftHr":8,"shiftMin":0},{"date":"2025-12-05","clockIn":"08:43","clockOut":"16:43","break1":"11:43","break2":"13:23","shiftHr":8,"shiftMin":0},{"date":"2025-12-08","clockIn":"08:56","clockOut":"16:56","break1":"11:56","break2":"13:36","shiftHr":8,"shiftMin":0},{"date":"2025-12-09","clockIn":"08:50","clockOut":"16:50","break1":"11:50","break2":"13:30","shiftHr":8,"shiftMin":0},{"date":"2025-12-10","clockIn":"08:56","clockOut":"16:56","break1":"11:56","break2":"13:36","shiftHr":8,"shiftMin":0},{"date":"2025-12-11","clockIn":"08:51","clockOut":"16:51","break1":"11:51","break2":"13:31","shiftHr":8,"shiftMin":0},{"date":"2025-12-12","clockIn":"09:01","clockOut":"17:01","break1":"12:01","break2":"13:41","shiftHr":8,"shiftMin":0},{"date":"2025-12-15","clockIn":"08:55","clockOut":"16:55","break1":"11:55","break2":"13:35","shiftHr":8,"shiftMin":0},{"date":"2025-12-16","clockIn":"08:33","clockOut":"16:33","break1":"11:33","break2":"13:13","shiftHr":8,"shiftMin":0},{"date":"2025-12-17","clockIn":"08:33","clockOut":"17:01","lunchOut":"11:52","lunchIn":"12:20","break1":"11:33","break2":"13:41","shiftHr":8,"shiftMin":0},{"date":"2025-12-18","clockIn":"08:53","clockOut":"16:53","break1":"11:53","break2":"13:33","shiftHr":8,"shiftMin":0},{"date":"2025-12-19","clockIn":"08:41","clockOut":"16:41","break1":"11:41","break2":"13:21","shiftHr":8,"shiftMin":0},{"date":"2025-12-22","clockIn":"08:09","clockOut":"16:12","break1":"11:09","break2":"12:52","shiftHr":8,"shiftMin":3},{"date":"2025-12-23","clockIn":"08:36","clockOut":"16:36","break1":"11:36","break2":"13:16","shiftHr":8,"shiftMin":0},{"date":"2025-12-24","shiftHr":8,"shiftMin":0,"note":"HOLIDAY"},{"date":"2025-12-25","shiftHr":8,"shiftMin":0,"note":"HOLIDAY"},{"date":"2025-12-26","clockIn":"08:59","clockOut":"16:59","break1":"11:59","break2":"13:39","shiftHr":8,"shiftMin":0},{"date":"2025-12-29","clockIn":"08:51","clockOut":"16:51","break1":"11:51","break2":"13:31","shiftHr":8,"shiftMin":0},{"date":"2025-12-30","clockIn":"08:47","clockOut":"16:51","break1":"11:47","break2":"13:31","shiftHr":8,"shiftMin":4},{"date":"2025-12-31","clockIn":"08:49","clockOut":"16:49","break1":"11:49","break2":"13:29","shiftHr":8,"shiftMin":0},{"date":"2026-01-01","shiftHr":8,"shiftMin":0,"note":"HOLIDAY"},{"date":"2026-01-02","clockIn":"08:58","clockOut":"16:58","break1":"11:58","break2":"13:38","shiftHr":8,"shiftMin":0},{"date":"2026-01-05","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2026-01-06","clockIn":"08:43","clockOut":"16:43","break1":"11:43","break2":"13:23","shiftHr":8,"shiftMin":0},{"date":"2026-01-07","clockIn":"08:46","clockOut":"16:47","break1":"11:46","break2":"13:27","shiftHr":8,"shiftMin":1},{"date":"2026-01-08","clockIn":"08:51","clockOut":"16:51","break1":"11:51","break2":"13:31","shiftHr":8,"shiftMin":0},{"date":"2026-01-09","clockIn":"08:53","clockOut":"17:35","lunchOut":"13:42","lunchIn":"14:24","break1":"11:53","break2":"14:15","shiftHr":8,"shiftMin":0},{"date":"2026-01-12","clockIn":"08:51","clockOut":"16:51","break1":"11:51","break2":"13:31","shiftHr":8,"shiftMin":0},{"date":"2026-01-13","clockIn":"08:47","clockOut":"16:48","break1":"11:47","break2":"13:28","shiftHr":8,"shiftMin":1},{"date":"2026-01-14","clockIn":"08:47","clockOut":"16:47","break1":"11:47","break2":"13:27","shiftHr":8,"shiftMin":0},{"date":"2026-01-15","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2026-01-16","clockIn":"08:54","clockOut":"16:54","break1":"11:54","break2":"13:34","shiftHr":8,"shiftMin":0},{"date":"2026-01-19","shiftHr":8,"shiftMin":0,"note":"HOLIDAY"},{"date":"2026-01-20","clockIn":"08:53","clockOut":"16:53","break1":"11:53","break2":"13:33","shiftHr":8,"shiftMin":0},{"date":"2026-01-21","clockIn":"08:52","clockOut":"16:52","break1":"11:52","break2":"13:32","shiftHr":8,"shiftMin":0},{"date":"2026-01-22","clockIn":"08:57","clockOut":"13:27","break1":"11:57","break2":"10:07","shiftHr":4,"shiftMin":30},{"date":"2026-01-23","clockIn":"08:50","clockOut":"16:50","break1":"11:50","break2":"13:30","shiftHr":8,"shiftMin":0},{"date":"2026-01-26","clockIn":"08:52","clockOut":"16:53","break1":"11:52","break2":"13:33","shiftHr":8,"shiftMin":1},{"date":"2026-01-27","clockIn":"08:44","clockOut":"16:44","break1":"11:44","break2":"13:24","shiftHr":8,"shiftMin":0},{"date":"2026-01-28","clockIn":"08:43","clockOut":"16:43","break1":"11:43","break2":"13:23","shiftHr":8,"shiftMin":0},{"date":"2026-01-29","clockIn":"09:01","clockOut":"17:01","break1":"12:01","break2":"13:41","shiftHr":8,"shiftMin":0},{"date":"2026-01-30","clockIn":"08:57","clockOut":"10:57","break1":"11:57","break2":"07:37","shiftHr":2,"shiftMin":0},{"date":"2026-02-02","clockIn":"08:57","clockOut":"16:57","break1":"11:57","break2":"13:37","shiftHr":8,"shiftMin":0},{"date":"2026-02-03","clockIn":"08:50","clockOut":"16:50","break1":"11:50","break2":"13:30","shiftHr":8,"shiftMin":0},{"date":"2026-02-04","clockIn":"08:50","clockOut":"16:50","break1":"11:50","break2":"13:30","shiftHr":8,"shiftMin":0},{"date":"2026-02-05","clockIn":"08:50","clockOut":"16:50","break1":"11:50","break2":"13:30","shiftHr":8,"shiftMin":0},{"date":"2026-02-06","clockIn":"08:47","clockOut":"16:47","break1":"11:47","break2":"13:27","shiftHr":8,"shiftMin":0},{"date":"2026-02-09","clockIn":"08:49","clockOut":"13:49","break1":"11:49","break2":"10:29","shiftHr":5,"shiftMin":0},{"date":"2026-02-10","clockIn":"08:33","clockOut":"16:34","break1":"11:33","break2":"13:14","shiftHr":8,"shiftMin":1},{"date":"2026-02-11","clockIn":"08:48","clockOut":"16:50","break1":"11:48","break2":"13:30","shiftHr":8,"shiftMin":2},{"date":"2026-02-12","clockIn":"08:44","clockOut":"16:44","break1":"11:44","break2":"13:24","shiftHr":8,"shiftMin":0},{"date":"2026-02-13","clockIn":"08:49","clockOut":"16:49","break1":"11:49","break2":"13:29","shiftHr":8,"shiftMin":0},{"date":"2026-02-16","clockIn":"08:48","clockOut":"16:48","break1":"11:48","break2":"13:28","shiftHr":8,"shiftMin":0},{"date":"2026-02-17","clockIn":"08:46","clockOut":"16:46","break1":"11:46","break2":"13:26","shiftHr":8,"shiftMin":0},{"date":"2026-02-18","clockIn":"08:55","clockOut":"16:55","break1":"11:55","break2":"13:35","shiftHr":8,"shiftMin":0},{"date":"2026-02-19","clockIn":"08:56","clockOut":"16:56","break1":"11:56","break2":"13:36","shiftHr":8,"shiftMin":0},{"date":"2026-02-20","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2026-02-23","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2026-02-24","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2026-02-25","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2026-02-26","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2026-02-27","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2026-03-02","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2026-03-03","clockIn":"07:56","clockOut":"16:00","break1":"10:56","break2":"12:40","shiftHr":8,"shiftMin":4},{"date":"2026-03-04","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2026-03-05","clockIn":"08:38","clockOut":"16:38","break1":"11:38","break2":"13:18","shiftHr":8,"shiftMin":0},{"date":"2026-03-06","clockIn":"08:25","clockOut":"16:25","break1":"11:25","break2":"13:05","shiftHr":8,"shiftMin":0},{"date":"2026-03-09","clockIn":"08:32","clockOut":"16:32","break1":"11:32","break2":"13:12","shiftHr":8,"shiftMin":0},{"date":"2026-03-10","clockIn":"08:35","clockOut":"16:35","break1":"11:05","break2":"13:15","shiftHr":8,"shiftMin":0},{"date":"2026-03-11","clockIn":"08:29","clockOut":"16:29","break1":"10:59","break2":"13:09","shiftHr":8,"shiftMin":0},{"date":"2026-03-12","clockIn":"08:42","clockOut":"16:42","break1":"11:12","break2":"13:22","shiftHr":8,"shiftMin":0},{"date":"2026-03-13","clockIn":"08:45","clockOut":"16:45","break1":"11:15","break2":"13:25","shiftHr":8,"shiftMin":0},{"date":"2026-03-16","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2026-03-17","clockIn":"08:42","clockOut":"16:42","break1":"11:12","break2":"13:22","shiftHr":8,"shiftMin":0},{"date":"2026-03-18","clockIn":"08:47","clockOut":"12:47","break1":"11:17","break2":"09:27","shiftHr":4,"shiftMin":0},{"date":"2026-03-19","clockIn":"08:30","clockOut":"16:30","break1":"11:00","break2":"13:10","shiftHr":8,"shiftMin":0},{"date":"2026-03-20","clockIn":"08:41","clockOut":"16:41","break1":"11:11","break2":"13:21","shiftHr":8,"shiftMin":0},{"date":"2026-03-23","clockIn":"08:46","clockOut":"14:46","break1":"11:16","break2":"11:26","shiftHr":6,"shiftMin":0},{"date":"2026-03-24","clockIn":"08:42","clockOut":"16:42","break1":"11:12","break2":"13:22","shiftHr":8,"shiftMin":0},{"date":"2026-03-25","clockIn":"08:44","clockOut":"16:44","break1":"11:14","break2":"13:24","shiftHr":8,"shiftMin":0},{"date":"2026-03-26","clockIn":"08:32","clockOut":"16:32","break1":"11:02","break2":"13:12","shiftHr":8,"shiftMin":0},{"date":"2026-03-27","clockIn":"08:42","clockOut":"17:14","lunchOut":"13:21","lunchIn":"13:53","break1":"11:12","break2":"13:54","shiftHr":8,"shiftMin":0},{"date":"2026-03-30","clockIn":"08:45","clockOut":"16:45","break1":"11:15","break2":"13:25","shiftHr":8,"shiftMin":0},{"date":"2026-03-31","clockIn":"08:47","clockOut":"13:47","break1":"11:17","break2":"10:27","shiftHr":5,"shiftMin":0},{"date":"2026-04-01","clockIn":"08:37","clockOut":"16:37","break1":"11:07","break2":"13:17","shiftHr":8,"shiftMin":0},{"date":"2026-04-02","clockIn":"08:38","clockOut":"16:38","break1":"11:08","break2":"13:18","shiftHr":8,"shiftMin":0},{"date":"2026-04-03","shiftHr":8,"shiftMin":0,"note":"HOLIDAY"},{"date":"2026-04-06","clockIn":"08:47","clockOut":"14:47","break1":"11:17","break2":"11:27","shiftHr":6,"shiftMin":0},{"date":"2026-04-07","clockIn":"08:42","clockOut":"16:42","break1":"11:12","break2":"13:22","shiftHr":8,"shiftMin":0},{"date":"2026-04-08","clockIn":"08:09","clockOut":"16:09","break1":"10:39","break2":"12:49","shiftHr":8,"shiftMin":0},{"date":"2026-04-09","clockIn":"08:44","clockOut":"15:24","break1":"11:14","break2":"12:04","shiftHr":6,"shiftMin":40},{"date":"2026-04-10","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2026-04-13","clockIn":"08:40","clockOut":"17:09","lunchOut":"10:54","lunchIn":"11:23","break1":"11:10","break2":"13:49","shiftHr":8,"shiftMin":0},{"date":"2026-04-14","clockIn":"08:42","clockOut":"16:42","break1":"11:12","break2":"13:22","shiftHr":8,"shiftMin":0},{"date":"2026-04-15","clockIn":"08:58","clockOut":"17:01","break1":"11:28","break2":"13:41","shiftHr":8,"shiftMin":3},{"date":"2026-04-16","clockIn":"06:43","clockOut":"14:43","break1":"09:13","break2":"11:23","shiftHr":8,"shiftMin":0},{"date":"2026-04-17","clockIn":"08:24","clockOut":"16:24","break1":"10:54","break2":"13:04","shiftHr":8,"shiftMin":0},{"date":"2026-04-20","clockIn":"08:37","clockOut":"16:37","break1":"11:07","break2":"13:17","shiftHr":8,"shiftMin":0},{"date":"2026-04-21","clockIn":"08:37","clockOut":"11:07","break1":"11:07","break2":"07:47","shiftHr":2,"shiftMin":30},{"date":"2026-04-22","clockIn":"08:40","clockOut":"12:40","break1":"11:10","break2":"09:20","shiftHr":4,"shiftMin":0},{"date":"2026-04-23","clockIn":"08:30","clockOut":"16:31","break1":"11:00","break2":"13:11","shiftHr":8,"shiftMin":1},{"date":"2026-04-24","clockIn":"08:41","clockOut":"16:41","break1":"11:11","break2":"13:21","shiftHr":8,"shiftMin":0},{"date":"2026-04-27","clockIn":"08:53","clockOut":"12:54","break1":"11:23","break2":"09:34","shiftHr":4,"shiftMin":1},{"date":"2026-04-28","clockIn":"08:45","clockOut":"14:00","break1":"11:15","break2":"10:40","shiftHr":5,"shiftMin":15},{"date":"2026-04-29","clockIn":"08:37","clockOut":"16:37","break1":"11:07","break2":"13:17","shiftHr":8,"shiftMin":0},{"date":"2026-04-30","clockIn":"08:22","clockOut":"16:22","break1":"10:52","break2":"13:02","shiftHr":8,"shiftMin":0},{"date":"2026-05-01","clockIn":"08:39","clockOut":"15:20","break1":"11:09","break2":"12:00","shiftHr":6,"shiftMin":41},{"date":"2026-05-04","clockIn":"08:34","clockOut":"16:34","break1":"11:34","break2":"13:14","shiftHr":8,"shiftMin":0},{"date":"2026-05-05","clockIn":"08:40","clockOut":"16:40","break1":"11:40","break2":"13:20","shiftHr":8,"shiftMin":0},{"date":"2026-05-06","clockIn":"08:30","clockOut":"09:30","break1":"11:30","break2":"06:10","shiftHr":1,"shiftMin":0},{"date":"2026-05-07","clockIn":"08:45","clockOut":"16:45","break1":"11:45","break2":"13:25","shiftHr":8,"shiftMin":0},{"date":"2026-05-08","clockIn":"08:25","clockOut":"16:25","break1":"11:25","break2":"13:05","shiftHr":8,"shiftMin":0},{"date":"2026-05-11","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2026-05-12","clockIn":"08:33","clockOut":"16:33","break1":"11:33","break2":"13:13","shiftHr":8,"shiftMin":0},{"date":"2026-05-13","clockIn":"08:40","clockOut":"16:40","break1":"11:40","break2":"13:20","shiftHr":8,"shiftMin":0},{"date":"2026-05-14","clockIn":"08:35","clockOut":"16:35","break1":"11:35","break2":"13:15","shiftHr":8,"shiftMin":0},{"date":"2026-05-15","clockIn":"08:39","clockOut":"16:39","break1":"11:39","break2":"13:19","shiftHr":8,"shiftMin":0},{"date":"2026-05-18","clockIn":"08:38","clockOut":"16:38","break1":"11:38","break2":"13:18","shiftHr":8,"shiftMin":0},{"date":"2026-05-19","clockIn":"08:43","clockOut":"16:43","break1":"11:43","break2":"13:23","shiftHr":8,"shiftMin":0},{"date":"2026-05-20","clockIn":"08:41","clockOut":"13:41","break1":"11:41","break2":"10:21","shiftHr":5,"shiftMin":0},{"date":"2026-05-21","clockIn":"08:34","clockOut":"16:34","break1":"11:34","break2":"13:14","shiftHr":8,"shiftMin":0},{"date":"2026-05-22","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2026-05-25","shiftHr":8,"shiftMin":0,"note":"HOLIDAY"},{"date":"2026-05-26","clockIn":"08:44","clockOut":"16:44","break1":"11:44","break2":"13:24","shiftHr":8,"shiftMin":0},{"date":"2026-05-27","clockIn":"08:40","clockOut":"16:40","break1":"11:40","break2":"13:20","shiftHr":8,"shiftMin":0},{"date":"2026-05-28","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2026-05-29","clockIn":"08:46","clockOut":"16:46","break1":"11:46","break2":"13:26","shiftHr":8,"shiftMin":0},{"date":"2026-06-01","clockIn":"08:48","clockOut":"16:48","break1":"11:48","break2":"13:28","shiftHr":8,"shiftMin":0},{"date":"2026-06-02","clockIn":"08:43","clockOut":"16:43","break1":"11:43","break2":"13:23","shiftHr":8,"shiftMin":0},{"date":"2026-06-03","clockIn":"07:52","clockOut":"15:52","break1":"10:52","break2":"12:32","shiftHr":8,"shiftMin":0},{"date":"2026-06-04","clockIn":"07:58","clockOut":"15:58","break1":"10:58","break2":"12:38","shiftHr":8,"shiftMin":0},{"date":"2026-06-05","clockIn":"07:57","clockOut":"11:57","break1":"10:57","break2":"08:37","shiftHr":4,"shiftMin":0},{"date":"2026-06-08","clockIn":"08:41","clockOut":"16:41","break1":"11:41","break2":"13:21","shiftHr":8,"shiftMin":0},{"date":"2026-06-09","clockIn":"08:38","clockOut":"16:38","break1":"11:38","break2":"13:18","shiftHr":8,"shiftMin":0},{"date":"2026-06-10","clockIn":"08:32","clockOut":"17:43","lunchOut":"12:00","lunchIn":"13:11","break1":"11:32","break2":"14:43","shiftHr":8,"shiftMin":0},{"date":"2026-06-11","clockIn":"08:45","clockOut":"16:45","break1":"11:45","break2":"13:25","shiftHr":8,"shiftMin":0},{"date":"2026-06-12","clockIn":"08:46","clockOut":"16:46","break1":"11:46","break2":"13:26","shiftHr":8,"shiftMin":0},{"date":"2026-06-15","clockIn":"08:38","clockOut":"16:38","break1":"11:38","break2":"13:18","shiftHr":8,"shiftMin":0},{"date":"2026-06-16","clockIn":"08:50","clockOut":"16:50","break1":"11:50","break2":"13:30","shiftHr":8,"shiftMin":0},{"date":"2026-06-17","clockIn":"08:44","clockOut":"16:44","break1":"11:44","break2":"13:24","shiftHr":8,"shiftMin":0},{"date":"2026-06-18","shiftHr":8,"shiftMin":0,"note":"PTO"},{"date":"2026-06-19","clockIn":"08:13","clockOut":"16:13","break1":"11:13","break2":"12:53","shiftHr":8,"shiftMin":0},{"date":"2026-06-22","clockIn":"08:40","clockOut":"16:40","break1":"11:40","break2":"13:20","shiftHr":8,"shiftMin":0},{"date":"2026-06-23","clockIn":"08:10","clockOut":"16:10","break1":"11:10","break2":"12:50","shiftHr":8,"shiftMin":0},{"date":"2026-06-24","clockIn":"08:48","clockOut":"16:48","break1":"11:48","break2":"13:28","shiftHr":8,"shiftMin":0},{"date":"2026-06-25","clockIn":"07:58","clockOut":"15:58","break1":"10:58","break2":"12:38","shiftHr":8,"shiftMin":0},{"date":"2026-06-26","clockIn":"08:39","clockOut":"16:39","break1":"11:39","break2":"13:19","shiftHr":8,"shiftMin":0},{"date":"2026-06-29","clockIn":"08:47","clockOut":"16:47","break1":"11:47","break2":"13:27","shiftHr":8,"shiftMin":0},{"date":"2026-06-30","clockIn":"08:39","clockOut":"16:39","break1":"11:39","break2":"13:19","shiftHr":8,"shiftMin":0},{"date":"2026-07-01","clockIn":"08:48","clockOut":"16:48","break1":"11:48","break2":"13:28","shiftHr":8,"shiftMin":0},{"date":"2026-07-02","clockIn":"08:28","clockOut":"15:28","break1":"11:28","break2":"12:08","shiftHr":7,"shiftMin":0},{"date":"2026-07-03","shiftHr":8,"shiftMin":0,"note":"HOLIDAY"},{"date":"2026-07-06","clockIn":"08:48","clockOut":"13:48","break1":"11:48","break2":"10:28","shiftHr":5,"shiftMin":0},{"date":"2026-07-07","clockIn":"08:32","clockOut":"16:32","break1":"11:32","break2":"13:12","shiftHr":8,"shiftMin":0},{"date":"2026-07-08","clockIn":"08:47","clockOut":"12:47","break1":"11:47","break2":"09:27","shiftHr":4,"shiftMin":0},{"date":"2026-07-09","clockIn":"08:54","clockOut":"17:13","lunchOut":"12:51","lunchIn":"13:10","break1":"11:54","break2":"13:53","shiftHr":8,"shiftMin":0},{"date":"2026-07-10","clockIn":"08:52","clockOut":"16:52","break1":"11:52","break2":"13:32","shiftHr":8,"shiftMin":0},{"date":"2026-07-13","clockIn":"08:30","clockOut":"16:30","break1":"11:30","break2":"13:10","shiftHr":8,"shiftMin":0},{"date":"2026-07-14","clockIn":"08:46","clockOut":"16:46","break1":"11:46","break2":"13:26","shiftHr":8,"shiftMin":0},{"date":"2026-07-15","clockIn":"08:49","clockOut":"16:49","break1":"11:49","break2":"13:29","shiftHr":8,"shiftMin":0},{"date":"2026-07-16","clockIn":"08:34","clockOut":"16:34","break1":"11:34","break2":"13:14","shiftHr":8,"shiftMin":0},{"date":"2026-07-17","clockIn":"08:53","clockOut":"12:53","break1":"11:53","break2":"09:33","shiftHr":4,"shiftMin":0},{"date":"2026-07-20","clockIn":"08:53","clockOut":"16:53","break1":"11:53","break2":"13:33","shiftHr":8,"shiftMin":0},{"date":"2026-07-21","clockIn":"08:53","clockOut":"16:53","break1":"11:53","break2":"13:33","shiftHr":8,"shiftMin":0},{"date":"2026-07-22","clockIn":"08:48","clockOut":"16:48","break1":"11:48","break2":"13:28","shiftHr":8,"shiftMin":0},{"date":"2026-07-23","clockIn":"08:55","clockOut":"16:55","break1":"11:55","break2":"13:35","shiftHr":8,"shiftMin":0},{"date":"2026-07-24","clockIn":"08:46","clockOut":"16:46","break1":"11:46","break2":"13:26","shiftHr":8,"shiftMin":0},{"date":"2026-07-27","clockIn":"08:34","clockOut":"16:34","break1":"11:34","break2":"13:14","shiftHr":8,"shiftMin":0},{"date":"2026-07-28","clockIn":"08:48","clockOut":"16:50","break1":"11:48","break2":"13:30","shiftHr":8,"shiftMin":2},{"date":"2026-07-29","clockIn":"09:00","clockOut":"17:00","break1":"12:00","break2":"13:40","shiftHr":8,"shiftMin":0},{"date":"2026-07-30","clockIn":"08:40","clockOut":"13:10","break1":"11:40","break2":"09:50","shiftHr":4,"shiftMin":30},{"date":"2026-07-31","clockIn":"08:44","clockOut":"16:44","break1":"11:44","break2":"13:24","shiftHr":8,"shiftMin":0},{"date":"2026-08-04","clockIn":"08:45","clockOut":"16:45","break1":"11:45","break2":"13:25","shiftHr":8,"shiftMin":0},{"date":"2026-08-05","clockIn":"08:52","clockOut":"16:52","break1":"11:52","break2":"13:32","shiftHr":8,"shiftMin":0},{"date":"2026-08-06","clockIn":"08:24","clockOut":"16:24","break1":"11:24","break2":"13:04","shiftHr":8,"shiftMin":0},{"date":"2026-08-07","clockIn":"08:35","clockOut":"16:35","break1":"11:35","break2":"13:15","shiftHr":8,"shiftMin":0},{"date":"2026-08-10","clockIn":"08:54","clockOut":"16:54","break1":"11:54","break2":"13:34","shiftHr":8,"shiftMin":0},{"date":"2026-08-11","clockIn":"08:39","clockOut":"16:39","break1":"11:39","break2":"13:19","shiftHr":8,"shiftMin":0},{"date":"2026-08-12","clockIn":"08:27","clockOut":"16:27","break1":"11:27","break2":"13:07","shiftHr":8,"shiftMin":0},{"date":"2026-08-13","clockIn":"08:45","clockOut":"16:45","break1":"11:45","break2":"13:25","shiftHr":8,"shiftMin":0},{"date":"2026-08-14","clockIn":"08:45","clockOut":"16:45","break1":"11:45","break2":"13:25","shiftHr":8,"shiftMin":0},{"date":"2026-08-17","clockIn":"08:42","clockOut":"16:42","break1":"11:42","break2":"13:22","shiftHr":8,"shiftMin":0},{"date":"2026-08-18","clockIn":"08:22","clockOut":"16:22","break1":"11:22","break2":"13:02","shiftHr":8,"shiftMin":0},{"date":"2026-08-19","clockIn":"08:51","clockOut":"16:51","break1":"11:51","break2":"13:31","shiftHr":8,"shiftMin":0},{"date":"2026-08-20","clockIn":"08:44","clockOut":"16:44","break1":"11:44","break2":"13:24","shiftHr":8,"shiftMin":0},{"date":"2026-08-21","clockIn":"08:28","clockOut":"16:28","break1":"11:28","break2":"13:08","shiftHr":8,"shiftMin":0},{"date":"2026-08-24","clockIn":"08:53","clockOut":"16:53","break1":"11:53","break2":"13:33","shiftHr":8,"shiftMin":0},{"date":"2026-08-25","clockIn":"08:20","clockOut":"16:20","break1":"11:20","break2":"13:00","shiftHr":8,"shiftMin":0},{"date":"2026-08-26","clockIn":"08:44","clockOut":"16:44","break1":"11:44","break2":"13:24","shiftHr":8,"shiftMin":0},{"date":"2026-08-27","clockIn":"08:42","clockOut":"16:42","break1":"11:42","break2":"13:22","shiftHr":8,"shiftMin":0},{"date":"2026-08-28","shiftHr":8,"shiftMin":0,"note":"OUT"},{"date":"2026-08-31","clockIn":"08:45","clockOut":"16:45","break1":"11:45","break2":"13:25","shiftHr":8,"shiftMin":0},{"date":"2026-09-01","clockIn":"08:41","clockOut":"16:41","break1":"11:41","break2":"13:21","shiftHr":8,"shiftMin":0},{"date":"2026-09-02","clockIn":"08:42","clockOut":"16:42","break1":"11:42","break2":"13:22","shiftHr":8,"shiftMin":0},{"date":"2026-09-03","clockIn":"08:31","clockOut":"16:31","break1":"11:31","break2":"13:11","shiftHr":8,"shiftMin":0},{"date":"2026-09-04","clockIn":"08:50","clockOut":"17:05","lunchOut":"12:02","lunchIn":"12:17","break1":"11:50","break2":"13:45","shiftHr":8,"shiftMin":0},{"date":"2026-09-07","shiftHr":8,"shiftMin":0,"note":"HOLIDAY"},{"date":"2026-09-08","clockIn":"08:42","clockOut":"16:42","break1":"11:42","break2":"13:22","shiftHr":8,"shiftMin":0},{"date":"2026-09-09","clockIn":"08:35","clockOut":"16:35","break1":"11:35","break2":"13:15","shiftHr":8,"shiftMin":0},{"date":"2026-09-10","clockIn":"08:17","clockOut":"16:17","break1":"11:17","break2":"12:57","shiftHr":8,"shiftMin":0},{"date":"2026-09-11","clockIn":"08:29","clockOut":"16:29","break1":"11:29","break2":"13:09","shiftHr":8,"shiftMin":0},{"date":"2026-09-14","shiftHr":8,"shiftMin":0,"note":"OUT"},{"date":"2026-09-15","clockIn":"08:37","clockOut":"17:37","break1":"12:37","break2":"14:17","shiftHr":9,"shiftMin":0},{"date":"2026-09-16","clockIn":"08:37","clockOut":"17:37","break1":"12:37","break2":"14:17","shiftHr":9,"shiftMin":0},{"date":"2026-09-17","clockIn":"08:15","clockOut":"17:15","break1":"12:15","break2":"13:55","shiftHr":9,"shiftMin":0},{"date":"2026-09-18","clockIn":"08:46","clockOut":"17:46","break1":"12:46","break2":"14:26","shiftHr":9,"shiftMin":0},{"date":"2026-09-21","clockIn":"08:46","clockOut":"16:46","break1":"11:46","break2":"13:26","shiftHr":8,"shiftMin":0},{"date":"2026-09-22","clockIn":"08:40","clockOut":"16:40","break1":"11:40","break2":"13:20","shiftHr":8,"shiftMin":0},{"date":"2026-11-26","shiftHr":8,"shiftMin":0,"note":"HOLIDAY"},{"date":"2026-11-27","shiftHr":8,"shiftMin":0,"note":"HOLIDAY"},{"date":"2026-12-24","shiftHr":8,"shiftMin":0,"note":"HOLIDAY"},{"date":"2026-12-25","shiftHr":8,"shiftMin":0,"note":"HOLIDAY"},{"date":"2027-01-01","shiftHr":8,"shiftMin":0,"note":"HOLIDAY"}],"calls":[{"date":"2026-08-04","count":12},{"date":"2026-08-05","count":16},{"date":"2026-08-06","count":24},{"date":"2026-08-07","count":0},{"date":"2026-08-10","count":24},{"date":"2026-08-11","count":24},{"date":"2026-08-12","count":44},{"date":"2026-08-14","count":32},{"date":"2026-08-17","count":32},{"date":"2026-08-18","count":30},{"date":"2026-08-19","count":30},{"date":"2026-08-20","count":31},{"date":"2026-08-21","count":28},{"date":"2026-08-24","count":26},{"date":"2026-08-25","count":10},{"date":"2026-08-26","count":27},{"date":"2026-08-27","count":26},{"date":"2026-08-31","count":4},{"date":"2026-09-01","count":16},{"date":"2026-09-02","count":56},{"date":"2026-09-03","count":10},{"date":"2026-09-08","count":29},{"date":"2026-09-09","count":26},{"date":"2026-09-10","count":11},{"date":"2026-09-11","count":26},{"date":"2026-09-15","count":53},{"date":"2026-09-16","count":35},{"date":"2026-09-17","count":29},{"date":"2026-09-21","count":28}],"callSettings":{"quotaPerDay":27,"quotaDays":13,"callStart":""},"weekly":[{"date":"2026-08-03","note":"OUT OF OFFICE"},{"date":"2026-08-04","core":77.63,"nonCore":14.13,"prod":105.29,"idle":67.55,"calls":12},{"date":"2026-08-05","core":90.53,"nonCore":4.02,"prod":89.57,"idle":40.12,"calls":16},{"date":"2026-08-06","core":92.37,"nonCore":6.76,"prod":100.07,"idle":34.25,"calls":24},{"date":"2026-08-07","core":61.57,"nonCore":35.89,"prod":92.28,"idle":42.13,"calls":0},{"date":"2026-08-10","core":85.01,"nonCore":8.66,"prod":102.64,"idle":59.15,"calls":24},{"date":"2026-08-11","core":46.59,"nonCore":47.98,"prod":100.77,"idle":55.78,"calls":24},{"date":"2026-08-12","core":83.67,"nonCore":9.0,"prod":176.71,"idle":63.12,"calls":44},{"date":"2026-08-13","note":"QPM BROKE"},{"date":"2026-08-14","core":70.78,"nonCore":27.56,"prod":152.97,"idle":37.75,"calls":32},{"date":"2026-08-17","core":89.12,"nonCore":8.71,"prod":133.3,"idle":40.03,"calls":32},{"date":"2026-08-18","core":94.78,"nonCore":7.84,"prod":189.76,"idle":18.62,"calls":30},{"date":"2026-08-19","core":81.45,"nonCore":17.81,"prod":133.34,"idle":33.77,"calls":30},{"date":"2026-08-20","core":71.56,"nonCore":32.84,"prod":116.13,"idle":10.72,"calls":31},{"date":"2026-08-21","core":95.6,"nonCore":8.66,"prod":112.43,"idle":11.5,"calls":28},{"date":"2026-08-24","core":64.49,"nonCore":57.57,"prod":109.1,"idle":11.75,"calls":26},{"date":"2026-08-25","core":93.61,"nonCore":7.96,"prod":108.36,"idle":23.92,"calls":10},{"date":"2026-08-26","core":96.21,"nonCore":6.95,"prod":102.03,"idle":16.98,"calls":27},{"date":"2026-08-27","core":68.31,"nonCore":31.52,"prod":110.98,"idle":31.88,"calls":26},{"date":"2026-08-28","note":"OUT OF OFFICE"},{"date":"2026-08-31","core":95.69,"nonCore":7.99,"prod":107.04,"idle":14.2,"calls":4},{"date":"2026-09-01","core":94.36,"nonCore":7.1,"prod":111.17,"idle":25.27,"calls":16},{"date":"2026-09-02","core":94.26,"nonCore":7.59,"prod":133.55,"idle":22.53,"calls":56},{"date":"2026-09-03","core":96.14,"nonCore":4.24,"prod":99.04,"idle":13.35,"calls":10},{"date":"2026-09-04","note":"QPM BROKE"},{"date":"2026-09-07","note":"HOLIDAY"},{"date":"2026-09-08","core":90.49,"nonCore":14.06,"prod":117.27,"idle":11.5,"calls":29},{"date":"2026-09-09","core":65.95,"nonCore":38.9,"prod":122.06,"idle":17.5,"calls":26},{"date":"2026-09-10","core":70.01,"nonCore":27.07,"prod":130.04,"idle":43.4,"calls":11},{"date":"2026-09-11","core":65.31,"nonCore":37.46,"prod":99.34,"idle":20.18,"calls":26},{"date":"2026-09-14","note":"OUT OF OFFICE"},{"date":"2026-09-15","core":93.6,"nonCore":6.87,"prod":126.05,"idle":27.8,"calls":53},{"date":"2026-09-16","core":96.64,"nonCore":5.92,"prod":111.79,"idle":17.12,"calls":35},{"date":"2026-09-17","core":93.31,"nonCore":6.15,"prod":99.8,"idle":32.9,"calls":29},{"date":"2026-09-18","core":63.43,"nonCore":37.08,"prod":111.36,"idle":27.73},{"date":"2026-09-21","core":98.12,"nonCore":7.9,"prod":101.67,"idle":2.88,"calls":28}],"pdd":{"2025":["Trained the floor on using Genesys","Ran tests for SAP/HANA S4","Completed and shared my note creation excel spreadsheet with my peers.","Continued work on the Onboarding of Billing controls training creation project.","Continued to support the 4th floor from the Blue Flame Committee","Trained the payments team on the ZP10 Escheatment process","Trained AVG on the Final bill call and collect project","Hosted Billing Operations Meeting","Co-lead Customer Impact portion of Billing operations meeting","Presented Standard Collections Call project at Billing Operations Meeting","Joined the CSO Learning Community Project","Assisted with creation of the collection's team Training Guide Onenote","Participated in the AR Aging Industrial monthly meetings","I trained the Billing Operations departments on our new phone system Genesys. I trained the Account verification Group to take part in the Final Bill Call and Collect outbound project. I also trained the payments team to complete ZP10 Escheatment BPEMs.\nI also assisted in the creation of the Collection's team Onenote training/process guide as well as an excel spreadsheet that assists in creating consistent and accurate notes.","Shadowed AVG","Shadowed Payments","provided job shadow opportunities to several coworkers from nearby departments","Provided improvement ideas and recommendations to John Crabtree.","Recovered $254,987.04 of bad debt from 14 separate past due accounts for a Property Management Company","Rescued 4 Gooselings from the Lincoln Center Park","Applied for the IT Communications Technician position","Assisted in training 2 new teammates.","Completed \"From Excel to Tableau\" Linkedin Learning Course","Completed \"Excel: Advanced Formulas and Functions\" Linkedin Learning Course","Completed \"Excel: PivotTables for Beginners\" Linkedin Learning Course","Completed \"Accounting for Non-Accountants\" Linkedin Learning Course","Completed Atmos Energy Notification System training","Completed General Security training","Completed My Total Rewards training","Completed Employee IT Security Policies and Procedures training","Completed OSHA Emergency Action and Fire Prevention Plan training","Completed OSHA Hazard Communication and Preventing Exposure to Bloodborne Diseases training","Attended Soft skills training with Tara Owens","Attended the July 2025 Lunch and Learn \u2013 Customer Care & Customer Account Supervisors","Attended the June 2025 Lunch and Learn \u2013 Workforce Management","Attended the April 2025 Lunch and Learn - CSO Evolution - Pt. 1 - Rev Mgmt","Attended the CSO Training Summit with Jane Haag","Attended the March 2025 Lunch and Learn - Energy Assistance","Attended the January 2025 Lunch and Learn \u2013 Operations Overview, Pt. 2","Attended the November 2024 Lunch and Learn - Safety Specialist","Attended the October 2024 Lunch and Learn - HR","Attended Kentucky Certificate of Financial Need Training"],"2026":["I became the Chair of the Blue Flame Committee","Found 2000+ accounts with broken mailing addresses","Became a \"Collections Account Supervisor\" to assist CAS with irate customer","Recommended to have fountain shut off for geese to hatch safely","change to non-res process at the CCC. - adding spanish to BPEM title.","Assisted in training 2 new teammates","Proposed a Senior Collection Specalist position","Safety Over Competing Demands is my favorite ACTS principle because safety should never take a back seat. I make a point of pausing to weigh the safety impact of my decisions, even when other demands are pushing for a faster or easier path. I carry that same mindset with me everywhere, whether it's driving safely, keeping my home hazard-free, or setting a good safety example for my friends. This principle reflects the standard I hold myself to every day \u2014 being at my best means never compromising on safety to meet a competing priority.","Special Tasks","Account owing ~100k being served a notice by tech onsite. Has my number to contact","Created a comprehensive spreadsheet for the collections team to facilitate BPEM note and installment plan creation","industrial accounts recievable cleanup project","Taking over project run by Alex","assisted Cat with her project for emerging leaders","Regularly given special one off accounts to attempt collection of large debts, or facilitate installment plans to avoid disconnection","Something to Show side saddles about what we do.","Collections","ZC53 Non-residential Installment plans","ZC63 Debit Balance Transfers","a couple outbound Collection calls (assuming we are still doing them)","The ZC53s and ZC63s show what the bulk of our case work is, and how important it is to have accurate data entered into the bpem","The outbound calls to illustrate how our actions lead to customer callbacks and future requests","Linkedin Learning Courses completed this year:","Brain-Based Strategies for Professional Success","Understanding the Leadership Behaviors That Can Sabotage Your Success","Mastering Self-Motivation","Your Top AI Questions Answered: AI Literacy for Everyone","Build with AI: Building a Project with the ChatGPT API","Overcome Communication Challenges: Adapt Your Style for Success","Enhancing Excel with Generative AI Tools","How to Position Yourself for Promotion"]},"settings":{"break1OffHr":3,"break1OffMin":0,"break2OffHr":3,"break2OffMin":20},"theme":"light"};
/* ---------------- storage ---------------- */
const STORE_KEY = "collectionsWorkbench_v1";
function emptyData(){
  return {
    timesheet: [],       // {date, clockIn, lunchOut, lunchIn, break1, break2, clockOut, shiftHr, shiftMin}
    calls: [],            // {date, count}
    callSettings: {callStart:""},
    weekly: [],            // {date, core, nonCore, prod, idle, calls}
    pdd: {},                // {year: [entries]}
    notes: [],             // {ts: ISO datetime, text}
    schedule: [],          // {id, date, time, label} -- meetings/coaching/etc for a given day
    templates: {},         // key -> customised note wording (see TEMPLATE_DEFAULTS)
    caseTypes: [],         // your own case types: {id, code, name, minutes, fields:[{key,label,kind,choices}], notes:[{title,text}]} (js/case-types.js)
    pddLast: null,         // ISO date of the last journal entry added (drives the nudge)
    pddSnooze: null,       // ISO date the nudge is snoozed until
    scheduleAskedDate: null, // last date the clock-in schedule prompt was shown
    settings: {break1OffHr:3, break1OffMin:0, break2OffHr:3, break2OffMin:20, alertLeadMin:2, alertSound:true, breakLengthMin:15},
    theme: "light"
  };
}
function loadData(){
  const base = emptyData();
  const defaultSettings = base.settings, defaultCallSettings = base.callSettings;
  let loaded = null;
  try{
    const raw = localStorage.getItem(STORE_KEY);
    if(raw) loaded = JSON.parse(raw);
  }catch(e){}
  // first run in this browser: seed from the imported spreadsheet data
  if(!loaded) loaded = JSON.parse(JSON.stringify(SEED_DATA));
  const merged = Object.assign(base, loaded);
  // shallow-merge settings specifically so new fields added later (like the
  // shift alert options) still get their default even for a browser that
  // already has an older settings object saved without them
  merged.settings = Object.assign({}, defaultSettings, loaded.settings || {});
  merged.callSettings = Object.assign({}, defaultCallSettings, loaded.callSettings || {});
  // One-time repair for data saved before notes stopped wiping a day's
  // stats: a weekly-log day with a note may have had its `calls` value
  // deleted even though the Calls log still has a real count for that
  // date -- backfill it so the monthly average isn't silently missing it.
  (merged.weekly || []).forEach(r=>{
    if(r.note && r.calls==null){
      const c = (merged.calls || []).find(x=>x.date===r.date);
      if(c) r.calls = c.count;
    }
  });
  return merged;
}
let DATA = loadData();
function save(){
  try{
    localStorage.setItem(STORE_KEY, JSON.stringify(DATA));
  }catch(e){
    toast("Couldn't save -- storage may be full. Use Backup to export your data now.");
  }
}

// All local file:// pages share ONE localStorage bucket per browser
// profile -- not scoped per file or folder. If this app is ever open in
// more than one tab/window at once, a background tab left stale would
// otherwise overwrite newer changes (including deletions) with its own
// outdated snapshot the next time anything in it autosaves. The
// 'storage' event fires in every OTHER open tab whenever one of them
// writes, so keep this tab's copy current instead of letting it drift.
window.addEventListener('storage', (e)=>{
  if(e.key !== STORE_KEY || !e.newValue) return;
  try{
    DATA = Object.assign(emptyData(), JSON.parse(e.newValue));
    refreshAll();
  }catch(err){}
});

function toast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toast._h);
  toast._h = setTimeout(()=>t.classList.remove('show'), 1600);
}

// Persistent, dismissible visual alert (distinct from the auto-fading toast
// above) for things the user must not miss -- shift alerts, break-over --
// but shouldn't block anything: a small corner chip that stays until
// clicked away.
function showAlertChip(msg, onDismiss){
  const box = document.getElementById('alertChips');
  const chip = document.createElement('div');
  chip.className = 'alert-chip';
  chip.innerHTML = `<span>${escapeHtml(msg)}</span><button class="icon-btn" title="Dismiss">✕</button>`;
  chip.querySelector('button').addEventListener('click', ()=>{
    chip.remove();
    if(onDismiss) onDismiss();
  });
  box.appendChild(chip);
}

// Browsers suspend AudioContext until the page has seen a real user gesture
// (click/keydown) -- create it lazily and keep trying to resume it on any
// interaction, so it's actually running by the time an alert needs to beep.
let sharedAudioCtx = null;
function ensureAudioCtx(){
  if(!sharedAudioCtx){
    try{ sharedAudioCtx = new (window.AudioContext||window.webkitAudioContext)(); }catch(e){ return null; }
  }
  if(sharedAudioCtx.state==='suspended'){ sharedAudioCtx.resume().catch(()=>{}); }
  return sharedAudioCtx;
}
document.addEventListener('click', ensureAudioCtx);
document.addEventListener('keydown', ensureAudioCtx);

function money(n){
  if(n===null||n===undefined||n===""||isNaN(n)) return "$0.00";
  const num = Number(n);
  const sign = num<0 ? "-" : "";
  return sign + "$" + Math.abs(num).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2});
}
function todayISO(){
  const d = new Date();
  return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,'0')+"-"+String(d.getDate()).padStart(2,'0');
}
function fmtDate(iso){
  if(!iso) return "";
  const [y,m,d] = iso.split("-");
  return `${m}/${d}/${y}`;
}
function nowHM(){
  const d = new Date();
  return String(d.getHours()).padStart(2,'0')+":"+String(d.getMinutes()).padStart(2,'0');
}
function parseHM(str){ // "HH:MM" -> minutes since midnight
  if(!str) return null;
  const [h,m] = str.split(":").map(Number);
  if(isNaN(h)||isNaN(m)) return null;
  return h*60+m;
}
function minutesToHM(mins){
  if(mins===null||mins===undefined||isNaN(mins)) return "—";
  const sign = mins<0?"-":"";
  mins = Math.abs(Math.round(mins));
  return `${sign}${Math.floor(mins/60)}h ${mins%60}m`;
}
function escapeHtml(s){
  return String(s===undefined||s===null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}

/* ---------------- clipboard ---------------- */
function copyText(text){
  navigator.clipboard.writeText(text).then(()=>toast("Copied to clipboard")).catch(()=>{
    const ta=document.createElement('textarea'); ta.value=text; document.body.appendChild(ta);
    ta.select(); document.execCommand('copy'); document.body.removeChild(ta);
    toast("Copied to clipboard");
  });
}
document.addEventListener('click', e=>{
  const cb = e.target.closest('[data-copy]');
  if(cb){ copyText(document.getElementById(cb.dataset.copy).textContent); }
  const cbt = e.target.closest('[data-copy-text]');
  if(cbt){ copyText(cbt.dataset.copyText); }
  const cba = e.target.closest('[data-copy-area]');
  if(cba){ copyText(document.getElementById(cba.dataset.copyArea).value); }
  const nb = e.target.closest('[data-now]');
  if(nb){
    const el = document.getElementById(nb.dataset.now);
    el.value = nowHM();
    el.dispatchEvent(new Event('input', {bubbles:true}));
    el.dispatchEvent(new Event('change', {bubbles:true}));
    if(nb.dataset.now==='t_clockIn' && typeof maybePromptSchedule==='function') maybePromptSchedule();
  }
});

/* ---------------- theme ---------------- */
const THEME_ORDER = ['light','dark','flagship'];
const THEME_LABEL = {light:'☀ Light', dark:'🌙 Dark', flagship:'🎨 Flagship'};
function applyTheme(){
  document.documentElement.setAttribute('data-theme', DATA.theme);
  const btn = document.getElementById('themeToggle');
  if(btn) btn.textContent = THEME_LABEL[DATA.theme] || THEME_LABEL.light;
}
document.getElementById('themeToggle').addEventListener('click', ()=>{
  const i = THEME_ORDER.indexOf(DATA.theme);
  DATA.theme = THEME_ORDER[(i+1) % THEME_ORDER.length] || 'light';
  save(); applyTheme();
});

/* ---------------- tabs ---------------- */
document.getElementById('tabNav').addEventListener('click', e=>{
  const b = e.target.closest('button[data-tab]');
  if(!b) return;
  document.querySelectorAll('#tabNav button').forEach(x=>x.classList.remove('active'));
  b.classList.add('active');
  document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
  document.getElementById('view-'+b.dataset.tab).classList.add('active');
});
/* Case Notes: the Case type dropdown shows one case panel at a time. Built-in panels are sub-<value>;
   your own case types (js/case-types.js) use the same pattern. */
function showCasePanel(id){
  document.querySelectorAll('#view-notes .sub-panel').forEach(v=>v.classList.toggle('active', v.id === 'sub-'+id));
}
document.getElementById('caseType').addEventListener('change', e=>{
  if(e.target.value.startsWith('__')) return;   // "+ Add a case type…" is handled in js/case-types.js
  showCasePanel(e.target.value);
});

/* ---------------- live clock ---------------- */
function tickClock(){
  const d = new Date();
  document.getElementById('liveClock').textContent = d.toLocaleTimeString();
  updateClockStatus();
  if(typeof refreshTodayBar==='function') refreshTodayBar();
  if(typeof refreshCalls==='function') refreshCalls();
  if(typeof checkShiftAlerts==='function') checkShiftAlerts();
  if(typeof updateBreakCountdown==='function') updateBreakCountdown();
  if(typeof refreshDashboard==='function') refreshDashboard();
  if(typeof refreshTickerBanner==='function') refreshTickerBanner();
}
setInterval(tickClock, 1000);
// The today-bar's ticker lists everything still ahead today -- Break 1/2,
// Clock Out, and schedule items -- in chronological order, scrolling
// continuously. Items drop out once they're done so it only ever shows
// what's still coming. Only rebuilt (and the scroll animation restarted)
// when the actual set of items changes, not on every 1s tick.
let lastTickerSignature = null;
// Shared by the today-bar ticker, the today-bar "Next" segment, and the
// Today card's Next bubble -- everything that needs to know what's coming
// up soonest (break, Clock Out, or a schedule item) uses this same list,
// so they can never disagree with each other.
function computeUpcomingItems(){
  const {b1, b2, outM, break1Remaining, break2Remaining, remaining} = readTodayState();
  const nowMin = new Date().getHours()*60+new Date().getMinutes();
  const scheduleItems = DATA.schedule.filter(s=>s.date===todayISO()).map(s=>{
    const m = parseHM(s.time);
    return {id:s.id, icon:'📌', label:s.label, atMin:m, remain: m!==null ? m-nowMin : null};
  });

  return [
    {key:'break1', icon:'☕', label:'Break 1', atMin:b1, remain:break1Remaining},
    {key:'break2', icon:'☕', label:'Break 2', atMin:b2, remain:break2Remaining},
    {key:'clockOut', icon:'🚪', label:'Clock Out', atMin:outM, remain:remaining},
    ...scheduleItems.map(s=>({...s, key:'sch-'+s.id}))
  ].filter(i=> i.remain!==null && i.remain>0 && i.atMin!==null)
   .sort((a,b)=>a.remain-b.remain);
}
function refreshTickerBanner(){
  const track = document.getElementById('tickerTrack');
  const viewport = document.getElementById('tickerViewport');
  if(!track || !viewport) return;

  const items = computeUpcomingItems();

  // "Next" is a live countdown, so it's recomputed every tick regardless of
  // whether the ticker's own item set (below) has changed.
  const nextEl = document.getElementById('tb_next');
  if(nextEl){
    nextEl.textContent = items.length ? `⏱ Next: ${items[0].label} in ${minutesToHM(items[0].remain)}` : "";
  }

  // "Earned this week" (same figure as the Dashboard tile, js/week-pay.js) rides
  // at the end of the ticker. It ticks every second, so its text is updated in
  // place; only showing/hiding it changes the signature and rebuilds the strip.
  const payText = typeof weekPayTickerText==='function' ? weekPayTickerText() : null;
  const payHidden = !!(DATA.settings && DATA.settings.hidePay);
  const signature = items.map(i=>i.label+':'+i.atMin).join('|') + (payText===null ? '' : '|pay:'+payHidden);
  if(signature===lastTickerSignature){
    if(payText!==null) track.querySelectorAll('.tb-pay-amt').forEach(el=>{ if(el.textContent!==payText) el.textContent = payText; });
    return;
  }
  lastTickerSignature = signature;

  track.style.animation = 'none';
  track.classList.remove('scrolling');

  const payHtml = payText===null ? '' :
    `<span class="tb-ticker-item tb-ticker-pay">💵 Earned this week <b class="tb-pay-amt">${escapeHtml(payText)}</b></span><span class="tb-ticker-sep">•</span>`;

  if(!items.length){
    track.innerHTML = `<span class="tb-ticker-item muted">Nothing else scheduled</span>` +
      (payHtml ? `<span class="tb-ticker-sep">•</span>` + payHtml : '');
    return;
  }

  const itemHtml = items.map(i=>
    `<span class="tb-ticker-item">${i.icon} ${escapeHtml(i.label)} <b>${minutesLabel(i.atMin)}</b></span><span class="tb-ticker-sep">•</span>`
  ).join('') + payHtml;
  track.innerHTML = itemHtml + itemHtml; // duplicated for a seamless loop
  void track.offsetWidth; // force layout before measuring
  const singleWidth = track.scrollWidth / 2;
  const viewportWidth = viewport.clientWidth;
  track.style.animation = ''; // drop the inline reset, or it would keep overriding the .scrolling animation
  if(singleWidth <= viewportWidth){
    // fits fully -- no need to scroll, and no trailing "•" after the last item
    track.innerHTML = itemHtml.replace(/<span class="tb-ticker-sep">•<\/span>$/, '');
  } else {
    const pxPerSecond = 40;
    track.style.animationDuration = (singleWidth / pxPerSecond) + 's';
    track.classList.add('scrolling');
  }
}
// The fit check above measures text width, so redo it once the web fonts have
// loaded and whenever the window is resized; otherwise a strip measured with the
// fallback font can end up clipped instead of scrolling.
(function(){
  const remeasure = ()=>{ lastTickerSignature = null; refreshTickerBanner(); };
  if(document.fonts && document.fonts.ready) document.fonts.ready.then(remeasure);
  let t = 0;
  window.addEventListener('resize', ()=>{ clearTimeout(t); t = setTimeout(remeasure, 150); });
})();

/* ================= TIME CLOCK TAB ================= */
const tsFields = ['clockIn','lunchOut','lunchIn','break1','break2','clockOut'];
function tsInputId(f){ return 't_'+f; }
function findTodayEntry(){
  return DATA.timesheet.find(r=>r.date===todayISO());
}

// Clock Out / Break 1 / Break 2 are projected live from Clock In + shift length
// (and the break offsets below) as long as they're still "in sync". Editing one
// directly takes it out of sync so it stays put; the ⟳ button puts it back.
let tsSync = { clockOut:true, break1:true, break2:true };

function minutesToInputTime(mins){
  if(mins===null||mins===undefined||isNaN(mins)) return "";
  mins = ((Math.round(mins)%1440)+1440)%1440;
  return String(Math.floor(mins/60)).padStart(2,'0')+":"+String(mins%60).padStart(2,'0');
}
function projectTimes(){
  const inM = parseHM(document.getElementById('t_clockIn').value);
  if(inM===null) return {clockOut:null, break1:null, break2:null};
  const shiftHr = Number(document.getElementById('t_shiftHr').value)||0;
  const shiftMin = Number(document.getElementById('t_shiftMin').value)||0;
  const b1h = Number(document.getElementById('set_b1h').value)||0;
  const b1m = Number(document.getElementById('set_b1m').value)||0;
  const b2h = Number(document.getElementById('set_b2h').value)||0;
  const b2m = Number(document.getElementById('set_b2m').value)||0;

  // Lunch is unpaid and optional, but if taken it still has to be made up --
  // it pushes the projected Clock Out (and Break 2, which is offset from it)
  // back by however long the lunch actually was.
  let lunchMin = 0;
  const lOut = parseHM(document.getElementById('t_lunchOut').value);
  const lIn = parseHM(document.getElementById('t_lunchIn').value);
  if(lOut!==null && lIn!==null){
    let s = lOut, e = lIn;
    if(e<s) e += 1440;
    lunchMin = Math.max(0, e-s);
  }

  const outM = inM + shiftHr*60+shiftMin + lunchMin;
  return {
    clockOut: minutesToInputTime(outM),
    break1: minutesToInputTime(inM + b1h*60+b1m),
    break2: minutesToInputTime(outM - (b2h*60+b2m))
  };
}
function applyProjection(force){
  const proj = projectTimes();
  ['clockOut','break1','break2'].forEach(f=>{
    if(force || tsSync[f]){
      document.getElementById(tsInputId(f)).value = proj[f] || "";
      tsSync[f] = true;
    }
  });
  updateBreakOffsetLabels();
}
function updateBreakOffsetLabels(){
  document.getElementById('lbl_break1off').textContent = `(${document.getElementById('set_b1h').value}h ${document.getElementById('set_b1m').value}m after start)`;
  document.getElementById('lbl_break2off').textContent = `(${document.getElementById('set_b2h').value}h ${document.getElementById('set_b2m').value}m before end)`;
}

function loadTodayIntoForm(){
  document.getElementById('todayDateLbl').textContent = new Date().toLocaleDateString(undefined,{weekday:'long', year:'numeric', month:'long', day:'numeric'});
  document.getElementById('set_b1h').value = DATA.settings.break1OffHr;
  document.getElementById('set_b1m').value = DATA.settings.break1OffMin;
  document.getElementById('set_b2h').value = DATA.settings.break2OffHr;
  document.getElementById('set_b2m').value = DATA.settings.break2OffMin;
  document.getElementById('alertLeadMin').value = DATA.settings.alertLeadMin;
  document.getElementById('breakLengthMin').value = DATA.settings.breakLengthMin;
  document.getElementById('alertSound').checked = !!DATA.settings.alertSound;
  updateAlertStatusMsg();

  const entry = findTodayEntry();
  document.getElementById('t_clockIn').value = entry ? (entry.clockIn||"") : "";
  document.getElementById('t_lunchOut').value = entry ? (entry.lunchOut||"") : "";
  document.getElementById('t_lunchIn').value = entry ? (entry.lunchIn||"") : "";
  document.getElementById('t_shiftHr').value = entry && entry.shiftHr!=null ? entry.shiftHr : 8;
  document.getElementById('t_shiftMin').value = entry && entry.shiftMin!=null ? entry.shiftMin : 0;

  if(entry && (entry.clockOut||entry.break1||entry.break2)){
    // a saved day: keep its saved (possibly hand-moved) times as-is
    document.getElementById('t_clockOut').value = entry.clockOut||"";
    document.getElementById('t_break1').value = entry.break1||"";
    document.getElementById('t_break2').value = entry.break2||"";
    tsSync = {clockOut:false, break1:false, break2:false};
    updateBreakOffsetLabels();
  } else {
    tsSync = {clockOut:true, break1:true, break2:true};
    applyProjection(true);
  }
  updateClockStatus();
  refreshTodayBar();
}

// Commits the current form into DATA.timesheet without saving/toasting -- used
// by both the explicit Save button and the autosave/close-safety paths below.
function commitTodayEntry(){
  const date = todayISO();
  let entry = findTodayEntry();
  if(!entry){ entry = {date}; DATA.timesheet.push(entry); }
  tsFields.forEach(f=> entry[f] = document.getElementById(tsInputId(f)).value );
  entry.shiftHr = Number(document.getElementById('t_shiftHr').value)||0;
  entry.shiftMin = Number(document.getElementById('t_shiftMin').value)||0;
  DATA.timesheet.sort((a,b)=>a.date<b.date?-1:1);
  return entry;
}
document.getElementById('saveToday').addEventListener('click', ()=>{
  commitTodayEntry();
  save(); renderTimesheetTable(); refreshTodayBar();
  toast("Today's entry saved");
});

// Autosave: any change to today's fields is committed to storage after a
// short pause, so nothing is lost if the tab or browser closes before you
// remember to hit Save. A hard flush also runs on tab-hide/close as a
// safety net in case the debounce timer never gets to fire.
let tsAutosaveTimer = null;
function scheduleTodayAutosave(){
  clearTimeout(tsAutosaveTimer);
  tsAutosaveTimer = setTimeout(()=>{
    if(!document.getElementById('t_clockIn').value) return;
    commitTodayEntry(); save(); renderTimesheetTable();
  }, 800);
}
function flushTodayEntry(){
  clearTimeout(tsAutosaveTimer);
  if(document.getElementById('t_clockIn').value){ commitTodayEntry(); save(); }
}
window.addEventListener('beforeunload', flushTodayEntry);
document.addEventListener('visibilitychange', ()=>{ if(document.visibilityState==='hidden') flushTodayEntry(); });

document.getElementById('recalcToday').addEventListener('click', ()=>{
  tsSync = {clockOut:true, break1:true, break2:true};
  applyProjection(true);
  updateClockStatus(); refreshTodayBar(); scheduleTodayAutosave();
  toast("Projection recalculated");
});
document.getElementById('clearToday').addEventListener('click', ()=>{
  tsFields.forEach(f=> document.getElementById(tsInputId(f)).value = "" );
  tsSync = {clockOut:true, break1:true, break2:true};
  updateClockStatus(); refreshTodayBar();
});

// Clock In / shift length drive the projection for any field still "in sync"
['t_clockIn','t_shiftHr','t_shiftMin'].forEach(id=>{
  document.getElementById(id).addEventListener('input', ()=>{ applyProjection(false); updateClockStatus(); refreshTodayBar(); scheduleTodayAutosave(); });
});
// break offset defaults: persist across days, and re-project immediately
['set_b1h','set_b1m','set_b2h','set_b2m'].forEach(id=>{
  document.getElementById(id).addEventListener('input', ()=>{
    DATA.settings.break1OffHr = Number(document.getElementById('set_b1h').value)||0;
    DATA.settings.break1OffMin = Number(document.getElementById('set_b1m').value)||0;
    DATA.settings.break2OffHr = Number(document.getElementById('set_b2h').value)||0;
    DATA.settings.break2OffMin = Number(document.getElementById('set_b2m').value)||0;
    save();
    applyProjection(false); updateClockStatus(); refreshTodayBar();
  });
});
// shift alerts: notify a few minutes before each break and clock-out
function updateAlertStatusMsg(){
  const el = document.getElementById('alertStatusMsg');
  if(!el) return;
  if(typeof Notification==='undefined'){
    el.textContent = "Desktop notifications aren't supported in this browser -- you'll still get an in-app alert.";
  } else if(Notification.permission==='granted'){
    el.textContent = "Desktop notifications are on.";
  } else if(Notification.permission==='denied'){
    el.textContent = "Desktop notifications are blocked -- allow them in the browser's site settings, or rely on the in-app alert.";
  } else {
    el.textContent = "Click Enable Notifications to get a desktop popup too (an in-app alert always fires either way).";
  }
}
document.getElementById('alertEnableBtn').addEventListener('click', ()=>{
  if(typeof Notification==='undefined'){ updateAlertStatusMsg(); return; }
  Notification.requestPermission().then(updateAlertStatusMsg);
});
['alertLeadMin','breakLengthMin','alertSound'].forEach(id=>{
  document.getElementById(id).addEventListener('input', ()=>{
    DATA.settings.alertLeadMin = Number(document.getElementById('alertLeadMin').value)||0;
    DATA.settings.breakLengthMin = Number(document.getElementById('breakLengthMin').value)||15;
    DATA.settings.alertSound = document.getElementById('alertSound').checked;
    save();
  });
});

function playAlertBeep(){
  const ctx = ensureAudioCtx();
  if(!ctx) return;
  const go = ()=>{
    try{
      [0,0.18].forEach(delay=>{
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine'; o.frequency.value = 880;
        g.gain.setValueAtTime(0.0001, ctx.currentTime+delay);
        g.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime+delay+0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime+delay+0.32);
        o.connect(g); g.connect(ctx.destination);
        o.start(ctx.currentTime+delay); o.stop(ctx.currentTime+delay+0.35);
      });
    }catch(e){}
  };
  if(ctx.state==='suspended') ctx.resume().then(go).catch(()=>{});
  else go();
}
function fireShiftAlert(label, atMinutes, key){
  const msg = `${label} at ${minutesLabel(atMinutes)} -- ${DATA.settings.alertLeadMin} min from now`;
  startAlertFlash(key);
  showAlertChip("⏰ " + msg, stopAlertFlash);
  if(typeof Notification!=='undefined' && Notification.permission==='granted'){
    try{ new Notification("Collections Workbench", {body: msg}); }catch(e){}
  }
  if(DATA.settings.alertSound) playAlertBeep();
}
// Every alert also flashes every panel border in the current theme's accent
// color -- much harder to miss than a corner chip alone. Clears itself once
// the thing it warned about is actually reached, or immediately on dismiss.
let alertFlashActive = false;
let alertFlashKey = null;
function startAlertFlash(key){
  alertFlashActive = true;
  alertFlashKey = key;
  document.body.classList.add('flash-alert');
}
function stopAlertFlash(){
  alertFlashActive = false;
  alertFlashKey = null;
  document.body.classList.remove('flash-alert');
}
// which alerts have already fired, reset whenever the calendar date changes
let shiftAlertsFired = {date: null, fired: {}};
function checkShiftAlerts(){
  const today = todayISO();
  if(shiftAlertsFired.date !== today) shiftAlertsFired = {date: today, fired: {}};
  const lead = Number(DATA.settings.alertLeadMin)||0;
  if(lead<=0) return;
  const {break1Remaining, break2Remaining, remaining, b1, b2, outM} = readTodayState();
  const nowMin = new Date().getHours()*60+new Date().getMinutes();
  // every schedule item (meeting, coaching, etc) gets its own lead-time
  // alert too, same as a break or Clock Out -- not just the fixed shift
  // events.
  const scheduleChecks = DATA.schedule.filter(s=>s.date===today).map(s=>{
    const m = parseHM(s.time);
    return {key:'sch-'+s.id, remain: m!==null ? m-nowMin : null, label:s.label, at:m};
  });
  const checks = [
    {key:'break1', remain:break1Remaining, label:'Break 1', at:b1},
    {key:'break2', remain:break2Remaining, label:'Break 2', at:b2},
    {key:'clockOut', remain:remaining, label:'Clock Out', at:outM},
    ...scheduleChecks
  ];
  checks.forEach(c=>{
    if(c.remain==null || c.at==null || shiftAlertsFired.fired[c.key]) return;
    if(c.remain<=lead && c.remain>=0){
      fireShiftAlert(c.label, c.at, c.key);
      shiftAlertsFired.fired[c.key] = true;
    }
  });
  if(alertFlashActive && alertFlashKey){
    const active = checks.find(c=>c.key===alertFlashKey);
    if(active && active.remain!==null && active.remain<=0) stopAlertFlash();
  }
}

/* ================= BREAK SCREEN ================= */
// A break is purely a live countdown for your own awareness -- it's not a
// separate data field. Starting one records the actual start time into
// today's Break 1/2 field (same as hitting that field's Now button).
let onBreak = null; // {which:'break1'|'break2', endsAt: epoch ms}
let breakOverAlertFired = false;
function startBreak(which){
  const fieldId = which==='break1' ? 't_break1' : 't_break2';
  const el = document.getElementById(fieldId);
  el.value = nowHM();
  el.dispatchEvent(new Event('input', {bubbles:true}));
  el.dispatchEvent(new Event('change', {bubbles:true}));
  const lenMin = Number(DATA.settings.breakLengthMin)||15;
  onBreak = { which, endsAt: Date.now() + lenMin*60000 };
  breakOverAlertFired = false;
  document.getElementById('breakWhichLabel').textContent = which==='break1' ? 'Break 1' : 'Break 2';
  document.body.classList.add('on-break');
  updateBreakCountdown();
}
function endBreak(){
  onBreak = null;
  breakOverAlertFired = false;
  document.body.classList.remove('on-break');
}
function updateBreakCountdown(){
  if(!onBreak) return;
  const secLeft = Math.max(0, Math.ceil((onBreak.endsAt - Date.now())/1000));
  const mm = Math.floor(secLeft/60), ss = secLeft%60;
  document.getElementById('breakCountdown').textContent = `${mm}:${String(ss).padStart(2,'0')}`;
  if(secLeft<=0 && !breakOverAlertFired){
    breakOverAlertFired = true;
    const label = onBreak.which==='break1' ? 'Break 1' : 'Break 2';
    startAlertFlash('breakOver');
    showAlertChip(`⏰ ${label} is over -- back to work!`, stopAlertFlash);
    if(DATA.settings.alertSound) playAlertBeep();
    endBreak();
  }
}
document.getElementById('endBreakBtn').addEventListener('click', endBreak);

/* ================= WEEK POPUP ================= */
let weekPopupStart = null; // Date -- Monday of the currently shown week

function mondayOf(d){
  const day = d.getDay(); // 0=Sun..6=Sat
  const start = new Date(d);
  start.setDate(d.getDate() + (day===0?-6:1-day));
  start.setHours(0,0,0,0);
  return start;
}
function toISODateLocal(d){ return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,'0')+"-"+String(d.getDate()).padStart(2,'0'); }
function fmtShortDate(d){ return d.toLocaleDateString(undefined,{month:'short', day:'numeric'}); }

function renderWeekPopup(){
  const start = weekPopupStart;
  const end = new Date(start); end.setDate(start.getDate()+4); // Mon-Fri only -- no weekend shifts in this role
  document.getElementById('weekPopupRange').textContent = `${fmtShortDate(start)} – ${fmtShortDate(end)}, ${end.getFullYear()}`;

  const tbody = document.getElementById('weekPopupBody');
  tbody.innerHTML = "";
  const todayStr = todayISO();
  let totalMins = 0;
  for(let i=0;i<5;i++){
    const d = new Date(start); d.setDate(start.getDate()+i);
    const iso = toISODateLocal(d);
    const entry = DATA.timesheet.find(r=>r.date===iso);
    const wm = entry ? workedMinutes(entry) : null;
    if(wm) totalMins += wm;
    const dayName = d.toLocaleDateString(undefined,{weekday:'short'});
    const isToday = iso===todayStr;
    const tr = document.createElement('tr');
    if(isToday) tr.classList.add('wk-today-row');
    if(entry && entry.type && entry.type!=='normal'){
      const label = PAID_LEAVE_LABEL[entry.type] || entry.type;
      tr.innerHTML = `<td${isToday?' class="wk-today"':''}>${dayName} ${fmtShortDate(d)}</td>
        <td colspan="5" class="muted" style="font-style:italic;">${label} day</td>
        <td class="right">${wm!==null ? minutesToHM(wm) : "—"}</td>`;
    } else {
      tr.innerHTML = `<td${isToday?' class="wk-today"':''}>${dayName} ${fmtShortDate(d)}</td>
        <td>${entry && entry.clockIn ? minutesLabel(parseHM(entry.clockIn)) : "—"}</td>
        <td>${entry && entry.lunchOut && entry.lunchIn ? minutesLabel(parseHM(entry.lunchOut))+" – "+minutesLabel(parseHM(entry.lunchIn)) : "—"}</td>
        <td>${entry && entry.break1 ? minutesLabel(parseHM(entry.break1)) : "—"}</td>
        <td>${entry && entry.break2 ? minutesLabel(parseHM(entry.break2)) : "—"}</td>
        <td>${entry && entry.clockOut ? minutesLabel(parseHM(entry.clockOut)) : "—"}</td>
        <td class="right">${wm!==null ? minutesToHM(wm) : "—"}</td>`;
    }
    tbody.appendChild(tr);
  }
  document.getElementById('weekPopupTotal').textContent = minutesToHM(totalMins);
}

function openWeekPopup(){
  weekPopupStart = mondayOf(new Date());
  renderWeekPopup();
  document.getElementById('weekPopup').classList.add('show');
}
function closeWeekPopup(){
  document.getElementById('weekPopup').classList.remove('show');
}
document.getElementById('viewWeekBtn').addEventListener('click', openWeekPopup);
document.getElementById('weekPopupClose').addEventListener('click', closeWeekPopup);
document.getElementById('weekPopup').addEventListener('click', e=>{
  if(e.target.id==='weekPopup') closeWeekPopup();
});
document.addEventListener('keydown', e=>{
  if(e.key==='Escape' && document.getElementById('weekPopup').classList.contains('show')) closeWeekPopup();
});
document.getElementById('weekPopupPrev').addEventListener('click', ()=>{
  weekPopupStart.setDate(weekPopupStart.getDate()-7);
  renderWeekPopup();
});
document.getElementById('weekPopupNext').addEventListener('click', ()=>{
  weekPopupStart.setDate(weekPopupStart.getDate()+7);
  renderWeekPopup();
});
document.getElementById('weekPopupToday').addEventListener('click', ()=>{
  weekPopupStart = mondayOf(new Date());
  renderWeekPopup();
});

/* ================= SCHEDULE POPUP ================= */
// Asked once per day, right after clocking in -- "anything on your
// schedule today?" -- so meeting/coaching/etc items can show up on
// Today's Timeline. Re-openable any time via the timeline's + button.
function renderSchedulePopup(){
  const today = todayISO();
  const items = DATA.schedule.filter(s=>s.date===today).sort((a,b)=>{
    const am = parseHM(a.time), bm = parseHM(b.time);
    if(am===null && bm===null) return 0;
    if(am===null) return 1;
    if(bm===null) return -1;
    return am-bm;
  });
  const list = document.getElementById('schedulePopupList');
  if(!items.length){
    list.innerHTML = `<li class="muted" style="font-size:12.5px;">Nothing added yet today.</li>`;
    return;
  }
  list.innerHTML = items.map(s=>`<li class="sch-item">
      <span class="sch-time">${s.time ? minutesLabel(parseHM(s.time)) : "—"}</span>
      <span class="sch-label">${escapeHtml(s.label)}</span>
      <button class="icon-btn" data-del-sch="${s.id}" title="Remove">✕</button>
    </li>`).join('');
}
function openSchedulePopup(){
  renderSchedulePopup();
  document.getElementById('schedulePopup').classList.add('show');
}
function closeSchedulePopup(){
  document.getElementById('schedulePopup').classList.remove('show');
}
function maybePromptSchedule(){
  const today = todayISO();
  if(DATA.scheduleAskedDate===today) return;
  DATA.scheduleAskedDate = today;
  save();
  openSchedulePopup();
}
document.getElementById('schedulePopupClose').addEventListener('click', closeSchedulePopup);
document.getElementById('schedulePopupDone').addEventListener('click', closeSchedulePopup);
document.getElementById('schedulePopup').addEventListener('click', e=>{
  if(e.target.id==='schedulePopup') closeSchedulePopup();
});
document.addEventListener('keydown', e=>{
  if(e.key==='Escape' && document.getElementById('schedulePopup').classList.contains('show')) closeSchedulePopup();
});
document.getElementById('sch_add').addEventListener('click', ()=>{
  const time = document.getElementById('sch_time').value;
  const label = document.getElementById('sch_label').value.trim();
  if(!label){ toast("Add a description first"); return; }
  DATA.schedule.push({id: Date.now()+"-"+Math.random().toString(36).slice(2), date: todayISO(), time, label});
  save();
  document.getElementById('sch_time').value = "";
  document.getElementById('sch_label').value = "";
  renderSchedulePopup();
  if(typeof refreshDashboardTimeline==='function') refreshDashboardTimeline();
});
document.getElementById('schedulePopupList').addEventListener('click', e=>{
  const b = e.target.closest('[data-del-sch]');
  if(!b) return;
  DATA.schedule = DATA.schedule.filter(s=>s.id!==b.dataset.delSch);
  save();
  renderSchedulePopup();
  if(typeof refreshDashboardTimeline==='function') refreshDashboardTimeline();
});
document.getElementById('openSchedulePopupBtn').addEventListener('click', openSchedulePopup);
document.getElementById('dash_timeline').addEventListener('click', e=>{
  const b = e.target.closest('[data-del-sch]');
  if(!b) return;
  DATA.schedule = DATA.schedule.filter(s=>s.id!==b.dataset.delSch);
  save();
  refreshDashboardTimeline();
});

/* ================= DASHBOARD ================= */
document.getElementById('dash_clockIn').addEventListener('click', ()=>{
  const el = document.getElementById('t_clockIn');
  el.value = nowHM();
  el.dispatchEvent(new Event('input', {bubbles:true}));
  el.dispatchEvent(new Event('change', {bubbles:true}));
  toast("Clocked in");
  maybePromptSchedule();
});
document.getElementById('dash_clockOut').addEventListener('click', ()=>{
  const el = document.getElementById('t_clockOut');
  el.value = nowHM();
  el.dispatchEvent(new Event('input', {bubbles:true}));
  el.dispatchEvent(new Event('change', {bubbles:true}));
  toast("Clocked out");
});
document.getElementById('dash_startBreak1').addEventListener('click', ()=> startBreak('break1'));
document.getElementById('dash_startBreak2').addEventListener('click', ()=> startBreak('break2'));
document.getElementById('dash_callPlus').addEventListener('click', ()=> setTodayCalls(getTodayCalls()+1));
document.getElementById('dash_callMinus').addEventListener('click', ()=> setTodayCalls(Math.max(0,getTodayCalls()-1)));
document.querySelectorAll('[data-jump]').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const navBtn = document.querySelector(`#tabNav button[data-tab="${btn.dataset.jump}"]`);
    if(navBtn) navBtn.click();
  });
});
document.getElementById('dash_addNote').addEventListener('click', ()=>{
  const ta = document.getElementById('dash_noteText');
  const text = ta.value.trim();
  if(!text) return;
  const note = {ts: new Date().toISOString(), text};
  const remind = remindFromInput('dash_noteRemind');
  if(remind){ note.remind = remind; note.reminded = false; }
  DATA.notes.push(note);
  ta.value = "";
  if(document.getElementById('dash_noteRemind')) document.getElementById('dash_noteRemind').value = "";
  save();
  if(typeof renderNotes==='function') renderNotes();
  toast(remind ? "Note added with reminder" : "Note added");
});
document.getElementById('dash_noteText').addEventListener('keydown', e=>{
  if(e.key==='Enter' && (e.ctrlKey||e.metaKey)){ e.preventDefault(); document.getElementById('dash_addNote').click(); }
});

function refreshDashboard(){
  const {remaining, worked} = readTodayState();
  document.getElementById('dash_remaining').textContent = remaining!==null ? minutesToHM(remaining) : "—";
  document.getElementById('dash_worked').textContent = worked!==null ? minutesToHM(worked) : "—";
  const srcTag = document.getElementById('shiftStatusTag');
  const dTag = document.getElementById('dash_statusTag');
  dTag.className = srcTag.className;
  dTag.textContent = srcTag.textContent;
  document.getElementById('dash_statusDesc').textContent = document.getElementById('shiftStatusDesc').textContent;

  const nextBubble = document.getElementById('dash_nextBubble');
  const upcomingNow = computeUpcomingItems();
  if(upcomingNow.length){
    nextBubble.style.display = '';
    document.getElementById('dash_nextValue').textContent = `${upcomingNow[0].label} in ${minutesToHM(upcomingNow[0].remain)}`;
  } else {
    nextBubble.style.display = 'none';
  }

  document.getElementById('dash_callsToday').textContent = getTodayCalls();
  document.getElementById('dash_callsPerHr').textContent = document.getElementById('callsPerHrToday').textContent;
  document.getElementById('dash_callDaysMonth').textContent = document.getElementById('monthlyCallDays').textContent;
  document.getElementById('dash_weekHours').textContent = document.getElementById('weekHours').textContent;
  document.getElementById('dash_weekCalls').textContent = document.getElementById('weekCalls').textContent;

  const weekMins = Number(document.getElementById('weekHours').dataset.mins)||0;
  const weekHrsDecimal = weekMins/60;
  const weekPct = Math.min(100, Math.round((weekHrsDecimal/WEEKLY_HOURS_TARGET)*100));
  document.getElementById('dash_weekBar').style.width = weekPct + "%";
  document.getElementById('dash_weekBarLabel').textContent = `${weekHrsDecimal.toFixed(1)}h of ${WEEKLY_HOURS_TARGET}h target (${weekPct}%)`;

  const {total: monthly, days: callDays, avg} = monthCallStats(monthKey(todayISO()));
  document.getElementById('dash_monthlyCalls').textContent = monthly;
  document.getElementById('dash_monthlyLabel').textContent = callDays
    ? `Over ${callDays} call day${callDays===1?'':'s'} (avg ${avg} per call day)`
    : "No calls logged yet this month.";

  refreshDashboardTimeline();
}

function refreshDashboardTimeline(){
  const box = document.getElementById('dash_timeline');
  if(!box) return;
  const {inM, break1Remaining, break2Remaining, remaining} = readTodayState();
  const entry = {
    clockIn: document.getElementById('t_clockIn').value,
    lunchOut: document.getElementById('t_lunchOut').value,
    lunchIn: document.getElementById('t_lunchIn').value,
    break1: document.getElementById('t_break1').value,
    break2: document.getElementById('t_break2').value,
    clockOut: document.getElementById('t_clockOut').value
  };

  if(inM===null){
    box.innerHTML = `<p class="muted" style="font-size:12px;margin:4px 0;">Clock in to see today's timeline.</p>`;
    return;
  }

  // Schedule items (meetings/coaching/etc, added via the clock-in prompt or
  // the timeline's + button) are informational -- they never push Clock Out
  // later -- but they DO count as something upcoming, same as a break, so
  // the "next up" highlight (and the header pill) picks up a meeting that's
  // coming before your next break.
  const nowMinRaw = new Date().getHours()*60+new Date().getMinutes();
  const scheduleRows = DATA.schedule.filter(s=>s.date===todayISO()).map(s=>{
    const m = parseHM(s.time);
    return {key:'sch-'+s.id, icon:'📌', label:s.label, time: m!==null?minutesLabel(m):"—", done: m!==null && m<=nowMinRaw, min:m, isSchedule:true, id:s.id};
  });
  // note reminders due today show on the timeline too (informational, like a meeting)
  DATA.notes.filter(n=>n.remind && toISODateLocal(new Date(n.remind))===todayISO()).forEach(n=>{
    const d = new Date(n.remind), m = d.getHours()*60+d.getMinutes();
    const short = n.text.length>26 ? n.text.slice(0,25)+'…' : n.text;
    scheduleRows.push({key:'rem-'+n.ts, icon:'🔔', label:short, time:minutesLabel(m), done:!!n.reminded, min:m});
  });

  // The "next up" highlight uses the same shared pool as the today-bar
  // ticker/Next segment, so they can never disagree.
  const upcoming = computeUpcomingItems();
  const nextKey = upcoming.length ? upcoming[0].key : null;

  const lOut = parseHM(entry.lunchOut), lIn = parseHM(entry.lunchIn);
  let lunchTimeLabel = "—", lunchDone = false;
  if(lOut!==null && lIn!==null){
    lunchTimeLabel = `${minutesLabel(lOut)} – ${minutesLabel(lIn)}`;
    lunchDone = true;
  } else if(lOut!==null){
    lunchTimeLabel = `Started ${minutesLabel(lOut)}`;
  }

  const lunchRow = {key:'lunch', icon:'🍽️', label:'Lunch', time: lunchTimeLabel, done: lunchDone, optional: !(lOut!==null || lIn!==null), min: lOut};
  // Sort keys use the wrap-safe *Remaining values (nowMinRaw + remain)
  // rather than the raw field time -- a shift that crosses midnight (e.g.
  // clocking in at 4pm for an 8h shift puts Clock Out at 12:03am) would
  // otherwise sort Clock Out as if it were earlier in the day than Break 1/2.
  const timedRows = [
    {key:'clockIn', icon:'🕐', label:'Clock In', time: minutesLabel(inM), done:true, min: inM},
    {key:'break1', icon:'☕', label:'Break 1', time: minutesLabel(parseHM(entry.break1)), done: break1Remaining!==null && break1Remaining<=0, min: break1Remaining!==null ? nowMinRaw+break1Remaining : parseHM(entry.break1)},
    {key:'break2', icon:'☕', label:'Break 2', time: minutesLabel(parseHM(entry.break2)), done: break2Remaining!==null && break2Remaining<=0, min: break2Remaining!==null ? nowMinRaw+break2Remaining : parseHM(entry.break2)},
    {key:'clockOut', icon:'🚪', label:'Clock Out', time: minutesLabel(parseHM(entry.clockOut)), done: remaining!==null && remaining<=0, min: remaining!==null ? nowMinRaw+remaining : parseHM(entry.clockOut)}
  ];

  let rows;
  if(lOut!==null){
    rows = [...timedRows, lunchRow, ...scheduleRows].sort((a,b)=>(a.min??Infinity)-(b.min??Infinity));
  } else {
    // lunch hasn't been taken yet -- keep it pinned right after Clock In
    // (its usual spot) rather than letting it drift to the end
    const sorted = [...timedRows.slice(1), ...scheduleRows].sort((a,b)=>(a.min??Infinity)-(b.min??Infinity));
    rows = [timedRows[0], lunchRow, ...sorted];
  }
  // Lunch only appears once it's been scheduled/logged (Lunch Out or Lunch In filled in)
  if(lOut===null && lIn===null) rows = rows.filter(r=>r.key!=='lunch');

  box.innerHTML = rows.map(r=>{
    const isNext = r.key===nextKey;
    const cls = ['timeline-row'];
    if(r.done) cls.push('tl-done');
    if(isNext) cls.push('tl-next');
    const icon = r.done ? '✅' : (r.optional ? '·' : r.icon);
    const delBtn = r.isSchedule ? `<button class="icon-btn" data-del-sch="${r.id}" title="Remove" style="width:18px;height:18px;font-size:9px;margin-left:6px;">✕</button>` : '';
    return `<div class="${cls.join(' ')}">
      <span class="tl-label"><span class="tl-icon">${icon}</span>${escapeHtml(r.label)}</span>
      <span class="tl-time">${r.time}${delBtn}</span>
    </div>`;
  }).join('');
}

// hand-moving a projected field (typing, or hitting its Now button) takes it
// out of sync until "Recalculate Projection" puts it back.
['clockOut','break1','break2'].forEach(f=>{
  document.getElementById(tsInputId(f)).addEventListener('input', ()=>{
    tsSync[f] = false;
    updateClockStatus(); refreshTodayBar(); scheduleTodayAutosave();
  });
});
document.getElementById('t_lunchOut').addEventListener('input', ()=>{ applyProjection(false); updateClockStatus(); refreshTodayBar(); scheduleTodayAutosave(); });
document.getElementById('t_lunchIn').addEventListener('input', ()=>{ applyProjection(false); updateClockStatus(); refreshTodayBar(); scheduleTodayAutosave(); });

// Single source of truth for "where am I in today's shift" -- read once from
// the live form fields and shared by the Live Status card, the persistent
// today-bar, and the Calls tab (which used to each compute this separately
// and could drift out of sync with each other).
function readTodayState(){
  const entry = {
    clockIn: document.getElementById('t_clockIn').value,
    lunchOut: document.getElementById('t_lunchOut').value,
    lunchIn: document.getElementById('t_lunchIn').value,
    break1: document.getElementById('t_break1').value,
    break2: document.getElementById('t_break2').value,
    clockOut: document.getElementById('t_clockOut').value
  };
  const now = new Date();
  const nowMinRaw = now.getHours()*60+now.getMinutes();
  const inM = parseHM(entry.clockIn);
  const outMRaw = parseHM(entry.clockOut);
  const b1 = parseHM(entry.break1), b2 = parseHM(entry.break2);

  // Shifts that cross midnight (late Clock In + long shift) wrap past 1440;
  // unwrap everything relative to Clock In so "remaining"/"worked" stay
  // sane instead of going hugely negative or reading as already-elapsed.
  const outM = (outMRaw!==null && inM!==null && outMRaw<inM) ? outMRaw+1440 : outMRaw;
  const nowMin = (inM!==null && nowMinRaw<inM) ? nowMinRaw+1440 : nowMinRaw;

  const remaining = outM!==null ? outM-nowMin : null;
  const b1Adj = (b1!==null && inM!==null && b1<inM) ? b1+1440 : b1;
  const b2Adj = (b2!==null && inM!==null && b2<inM) ? b2+1440 : b2;
  const break1Remaining = b1Adj!==null ? b1Adj-nowMin : null;
  const break2Remaining = b2Adj!==null ? b2Adj-nowMin : null;

  // Worked so far: elapsed time from Clock In up to now (or Clock Out, once
  // reached) -- NOT the full Clock In-to-Clock Out span, which is only a
  // projection/target until the day is actually over.
  let worked = null;
  if(inM!==null){
    const cap = outM!==null ? Math.min(nowMin, outM) : nowMin;
    worked = Math.max(0, cap - inM);
    let lOut = parseHM(entry.lunchOut), lIn = parseHM(entry.lunchIn);
    if(lOut!==null && lIn!==null){
      if(lOut<inM) lOut += 1440;
      if(lIn<inM) lIn += 1440;
      const s = Math.max(lOut, inM), e = Math.min(lIn, cap);
      if(e>s) worked -= (e-s);
    }
  }
  return {entry, nowMin: nowMinRaw, inM, outM: outMRaw, b1, b2, remaining, worked, break1Remaining, break2Remaining};
}

function updateClockStatus(){
  const {entry, nowMin, inM, b1, b2, remaining, worked, outM} = readTodayState();

  document.getElementById('statRemaining').textContent = remaining!==null ? minutesToHM(remaining) : "—";
  document.getElementById('statWorked').textContent = worked!==null ? minutesToHM(worked) : "—";

  // status: 1 before break1, 2 between break1/break2, 4 near clock-out (<=10min) after break2, else 3
  const tag = document.getElementById('shiftStatusTag');
  const desc = document.getElementById('shiftStatusDesc');
  let label = "", cls = "ok";
  if(b1!==null && b2!==null && outM!==null){
    if(nowMin<=b1){ label="Before Break 1"; cls="ok"; }
    else if(nowMin>=b1 && nowMin<=b2){ label="Between Break 1 & 2"; cls="warn"; }
    else if((outM-nowMin)<=10 && nowMin>=b2){ label="Approaching Clock-Out"; cls="bad"; }
    else { label="Working"; cls="ok"; }
  } else {
    label = inM===null ? "Not clocked in" : "Working";
    cls = inM===null ? "warn" : "ok";
  }
  tag.className = "tag "+cls;
  tag.textContent = label;
  desc.textContent = outM!==null ? `Target/actual clock-out: ${minutesLabel(outM)}` : "Enter a Clock In time to see your shift status.";
}

function getWeekRange(d){
  const day = d.getDay(); // 0=Sun..6=Sat
  const start = new Date(d); start.setDate(d.getDate() + (day===0?-6:1-day)); start.setHours(0,0,0,0);
  const end = new Date(start); end.setDate(start.getDate()+6);
  const toISO = x => x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,'0')+"-"+String(x.getDate()).padStart(2,'0');
  return {startISO: toISO(start), endISO: toISO(end)};
}
function updateWeekSummary(){
  const {startISO, endISO} = getWeekRange(new Date());
  const todayStr = todayISO();
  let mins = 0;
  DATA.timesheet.forEach(r=>{
    if(r.date>=startISO && r.date<=endISO && r.date!==todayStr){
      const wm = workedMinutes(r);
      if(wm) mins += wm;
    }
  });
  // Today isn't done yet -- count only the hours actually worked so far
  // (same live math the Today panel uses), not the full projected shift,
  // unless today itself was logged as a PTO/UPTO/Holiday day.
  if(todayStr>=startISO && todayStr<=endISO){
    const todayEntry = DATA.timesheet.find(r=>r.date===todayStr);
    if(todayEntry && todayEntry.type && todayEntry.type!=='normal'){
      const wm = workedMinutes(todayEntry);
      if(wm) mins += wm;
    } else {
      const {worked} = readTodayState();
      if(worked) mins += worked;
    }
  }
  const calls = DATA.calls.filter(r=>r.date>=startISO && r.date<=endISO).reduce((s,r)=>s+(r.count||0),0);
  const wh = document.getElementById('weekHours'), wc = document.getElementById('weekCalls');
  if(wh){ wh.textContent = (mins/60).toFixed(1)+"h"; wh.dataset.mins = mins; }
  if(wc) wc.textContent = calls;
}
const WEEKLY_HOURS_TARGET = 40;

function refreshTodayBar(){
  const {remaining} = readTodayState();
  document.getElementById('bar_remaining').textContent = remaining!==null ? minutesToHM(remaining) : "—";
  if(typeof refreshCalls==='function') refreshCalls();
}

const PAID_LEAVE_LABEL = {pto:'PTO', upto:'UPTO', holiday:'Holiday'};
function workedMinutes(entry){
  if(!entry) return null;
  if(entry.type && entry.type!=='normal'){
    return Math.round((Number(entry.hours)||0)*60);
  }
  const inM = parseHM(entry.clockIn), outM = parseHM(entry.clockOut);
  if(inM===null || outM===null) return null;
  let total = outM - inM;
  const lOut = parseHM(entry.lunchOut), lIn = parseHM(entry.lunchIn);
  if(lOut!==null && lIn!==null) total -= (lIn - lOut);
  return total;
}
function minutesLabel(mins){
  if(mins===null||mins===undefined) return "—";
  mins = ((mins%1440)+1440)%1440;
  const h24 = Math.floor(mins/60), m = mins%60;
  const ap = h24>=12?"PM":"AM";
  let h12 = h24%12; if(h12===0) h12=12;
  return `${h12}:${String(m).padStart(2,'0')} ${ap}`;
}

function renderTimesheetTable(){
  const tbody = document.querySelector('#timesheetTable tbody');
  tbody.innerHTML = "";
  [...DATA.timesheet].sort((a,b)=>b.date<a.date?-1:1).forEach(entry=>{
    const wm = workedMinutes(entry);
    const tr = document.createElement('tr');
    if(entry.type && entry.type!=='normal'){
      const label = PAID_LEAVE_LABEL[entry.type] || entry.type;
      tr.innerHTML = `<td>${fmtDate(entry.date)}</td><td colspan="6" class="muted" style="font-style:italic;">${label} day</td><td class="right">${wm!==null?minutesToHM(wm):"—"}</td><td><button class="icon-btn" data-del-ts="${entry.date}">✕</button></td>`;
    } else {
      tr.innerHTML = `<td>${fmtDate(entry.date)}</td><td>${entry.clockIn||""}</td><td>${entry.lunchOut||""}</td><td>${entry.lunchIn||""}</td><td>${entry.break1||""}</td><td>${entry.break2||""}</td><td>${entry.clockOut||""}</td><td class="right">${wm!==null?minutesToHM(wm):"—"}</td><td><button class="icon-btn" data-del-ts="${entry.date}">✕</button></td>`;
    }
    tbody.appendChild(tr);
  });
}
document.querySelector('#timesheetTable').addEventListener('click', e=>{
  const b = e.target.closest('[data-del-ts]');
  if(!b) return;
  DATA.timesheet = DATA.timesheet.filter(r=>r.date!==b.dataset.delTs);
  save(); refreshAll();
});

document.getElementById('pto_date').value = todayISO();
document.getElementById('pto_add').addEventListener('click', ()=>{
  const date = document.getElementById('pto_date').value;
  if(!date){ toast("Pick a date first"); return; }
  const type = document.getElementById('pto_type').value;
  const hours = Number(document.getElementById('pto_hours').value)||0;
  DATA.timesheet = DATA.timesheet.filter(r=>r.date!==date);
  DATA.timesheet.push({date, type, hours});
  save(); refreshAll();
  toast(`${PAID_LEAVE_LABEL[type]} logged for ${fmtDate(date)}`);
});

/* ================= CALLS TAB ================= */
function findCallsEntry(date){ return DATA.calls.find(r=>r.date===date); }
function getTodayCalls(){ const e = findCallsEntry(todayISO()); return e ? e.count : 0; }
function setTodayCalls(n){
  n = Math.max(0, n);
  let e = findCallsEntry(todayISO());
  if(!e){ e = {date: todayISO(), count:0}; DATA.calls.push(e); }
  e.count = n;
  save(); refreshAll();
}
document.getElementById('callPlus').addEventListener('click', ()=> setTodayCalls(getTodayCalls()+1));
document.getElementById('callMinus').addEventListener('click', ()=> setTodayCalls(Math.max(0,getTodayCalls()-1)));
document.getElementById('callReset').addEventListener('click', ()=> setTodayCalls(0));
document.getElementById('callStart').addEventListener('change', ()=>{
  DATA.callSettings.callStart = document.getElementById('callStart').value;
  save(); refreshAll();
});
document.getElementById('callStartClear').addEventListener('click', ()=>{
  document.getElementById('callStart').value = "";
  DATA.callSettings.callStart = "";
  save(); refreshAll();
});
function monthKey(dateStr){ return dateStr.slice(0,7); }
// Calls aren't made every day any more, so a month is summed from the Calls
// log: total calls, the days that actually had calls, and the average per
// call day. There's no per-day quota.
function monthCallStats(mk){
  const rows = DATA.calls.filter(r=>monthKey(r.date)===mk && (r.count||0)>0);
  const total = rows.reduce((s,r)=>s+(r.count||0),0);
  const days = rows.length;
  return {total, days, avg: days ? Math.round((total/days)*10)/10 : null};
}
function refreshCalls(){
  updateWeekSummary();
  document.getElementById('callsToday').textContent = getTodayCalls();
  document.getElementById('ip_callsToday').textContent = getTodayCalls();
  // This runs every second -- never overwrite a field the user is in the middle of editing
  // (a time box only has a value once the whole time is typed, so it would be reset mid-edit)
  const syncField = (id, v)=>{ const el = document.getElementById(id); if(el!==document.activeElement && el.value!==String(v)) el.value = v; };
  syncField('callStart', DATA.callSettings.callStart || "");

  // calls/hour today
  const startM = parseHM(DATA.callSettings.callStart);
  const now = new Date(); const nowMin = now.getHours()*60+now.getMinutes();
  let cph = "—";
  if(startM!==null && nowMin>startM){
    const hrs = (nowMin-startM)/60;
    cph = Math.ceil((getTodayCalls()/hrs)*10)/10;
  }
  document.getElementById('callsPerHrToday').textContent = cph;

  // monthly
  const ms = monthCallStats(monthKey(todayISO()));
  document.getElementById('monthlyCalls').textContent = ms.total;
  document.getElementById('monthlyCallDays').textContent = ms.days;
  document.getElementById('monthlyAvgPerCallDay').textContent = ms.avg!=null ? ms.avg : "—";

  document.getElementById('scriptOpener').textContent = '"This is Ben with Atmos Energy, your natural gas provider. I’m calling today regarding your past due balance of $$, and to give you the opportunity to resolve that balance in order to prevent service interruption. Please give us a call at our customer service number. That’s 888-286-6700. (RG ONLY) If you can’t afford paying your natural gas bill, please visit our website, atmosenergy.com/assistance, to find energy assistance agencies and resources. Thank you"';

  const tbody = document.querySelector('#callsTable tbody');
  tbody.innerHTML = "";
  [...DATA.calls].sort((a,b)=>b.date<a.date?-1:1).forEach(r=>{
    const tr = document.createElement('tr');
    tr.dataset.editDate = r.date;
    tr.title = "Click to edit this day";
    tr.innerHTML = `<td>${fmtDate(r.date)}</td><td class="right">${r.count}</td><td><button class="icon-btn" data-del-call="${r.date}">✕</button></td>`;
    tbody.appendChild(tr);
  });
}
document.querySelector('#callsTable tbody').addEventListener('click', e=>{
  if(e.target.closest('[data-del-call]')) return;
  const tr = e.target.closest('tr[data-edit-date]');
  if(!tr) return;
  document.getElementById('cl_date').value = tr.dataset.editDate;
  const entry = findCallsEntry(tr.dataset.editDate);
  document.getElementById('cl_count').value = entry ? entry.count : 0;
  document.getElementById('cl_date').scrollIntoView({behavior:'smooth', block:'center'});
});
document.querySelector('#callsTable').addEventListener('click', e=>{
  const b = e.target.closest('[data-del-call]');
  if(!b) return;
  DATA.calls = DATA.calls.filter(r=>r.date!==b.dataset.delCall);
  save(); refreshAll();
});

// manual add/edit for any date -- not just today's +/- counter
document.getElementById('cl_date').value = todayISO();
document.getElementById('cl_save').addEventListener('click', ()=>{
  const date = document.getElementById('cl_date').value;
  if(!date){ toast("Pick a date"); return; }
  const count = Math.max(0, Number(document.getElementById('cl_count').value)||0);
  let entry = findCallsEntry(date);
  if(!entry){ entry = {date, count:0}; DATA.calls.push(entry); }
  entry.count = count;
  DATA.calls.sort((a,b)=>a.date<b.date?-1:1);
  save(); refreshAll();
  toast("Call entry saved");
});
document.getElementById('cl_cancel').addEventListener('click', ()=>{
  document.getElementById('cl_date').value = todayISO();
  const entry = findCallsEntry(todayISO());
  document.getElementById('cl_count').value = entry ? entry.count : 0;
});

/* ================= CASE NOTES TAB ================= */
function val(id){ return document.getElementById(id).value.trim(); }
// Idle Time accepts either a plain decimal number of minutes, or a
// hh:mm:ss (or mm:ss, treated as hh:mm:ss with an implied leading 00)
// stopwatch-style duration, e.g. "07:13" -> 00:07:13 -> 7.2166... minutes.
function parseIdleMinutes(str){
  if(str===null || str===undefined) return null;
  str = String(str).trim();
  if(str==="") return null;
  if(str.includes(':')){
    let parts = str.split(':').map(p=>Number(p)||0);
    if(parts.length===2) parts = [0, ...parts];
    const [hh, mm, ss] = parts;
    return hh*60 + mm + ss/60;
  }
  const n = Number(str);
  return isNaN(n) ? null : n;
}
/* ---------------- editable note wording ----------------
   Every generated note is built from a template with {PLACEHOLDERS}. The defaults live here; anything
   you change in the "Edit wording" screen is stored in DATA.templates and wins over the default. */
const TEMPLATE_DEFAULTS = {
  zc63_note1:   {group:'ZC63 Debit Transfer', label:'Standard transfer note', vars:'TYPE (DEBIT or CREDIT), BAL, FROM, TO, HELPER (the "set up IP with n installments" text, blank if none)', text:'TRANSFERRED {TYPE} OF {BAL} FROM CA {FROM} TO CA {TO}. {HELPER}'},
  zc63_note2:   {group:'ZC63 Debit Transfer', label:'Debit already transferred (no installments)', vars:'none', text:'DEBIT ALREADY TRANSFERRED. CLOSED CASE, NO ACTION TAKEN'},
  zc63_note2_ip:{group:'ZC63 Debit Transfer', label:'Debit already transferred (with installments)', vars:'HELPER', text:'DEBIT ALREADY TRANSFERRED. {HELPER}'},
  zc63_note3:   {group:'ZC63 Debit Transfer', label:'CA reversed, no other active CAs', vars:'TO', text:"CA {TO} WAS REVERSED, NO OTHER ACTIVE CA'S. NO ACTION TAKEN, CLOSED CASE"},
  zc63_note4:   {group:'ZC63 Debit Transfer', label:'No balance located', vars:'FROM', text:'NO BALANCE LOCATED ON CA {FROM} CLOSED CASE, NO ACTION TAKEN.'},
  zd23_note1:   {group:'ZD23 Write-Off', label:'Transfer note', vars:'BAL, FROM, TO', text:'TRANSFERRED DEBIT OF {BAL} FROM CA {FROM} TO CA {TO}'},
  zd22_note1:   {group:'ZD22 Manual Write-Off', label:'Write-off note', vars:'BAL (remaining), FROM', text:'WROTE OFF DEBIT OF {BAL} FROM CA {FROM}'},
  zd26_note1:   {group:'ZD26 Reversal Issue', label:'Reversal note', vars:'BAL', text:'REVERSED ALL CHARGES ({BAL}) FROM 3+ YEARS AGO'},
  zp08_note1:   {group:'ZP08 / ZP10 Refund', label:'Release refund note', vars:'BAL, FROM, TYPE (account type name)', text:'RELEASED REFUND OF {BAL} FROM CA {FROM}. {TYPE} ACCOUNT'},
  zp08_note2:   {group:'ZP08 / ZP10 Refund', label:'Transfer credit note', vars:'BAL, FROM, TO', text:'TRANSFERRED CREDIT OF {BAL} FROM CA {FROM} TO CA {TO}'},
  fbcc_note1:   {group:'FBC&C', label:'Call result note', vars:'RESULT', text:'FINAL BILL & COLLECT OUTBOUND CALL: {RESULT}'},
  dun_note1:    {group:'Dunning Service Order', label:'Tag', vars:'BAL', text:'Tag. Past Due {BAL}'},
  dun_note2:    {group:'Dunning Service Order', label:'Disconnect', vars:'BAL', text:'Disconnect. Past Due {BAL}'},
  zb20_note1:   {group:'ZB20 Address Missing', label:'Note', vars:'none', text:'NO EMAIL ON FILE, CHANGED TO PAPER BILL. CLOSED CASE'},
  ip_note1:     {group:'IP Notes', label:'Standard IP setup', vars:'TOTAL, DOWN, COUNT, PER', text:'SET UP INSTALLMENT PLAN FOR TOTAL BAL OF {TOTAL} WITH {DOWN} DOWN AND {COUNT} INSTALLMENT(S) OF {PER}. ADVISED INSTALLMENT + CURRENT CHARGES DUE BY DUE DATE OR IP WILL DEFAULT. ADVISED IF DEFAULTED, MAY AFFECT ELIGIBILITY FOR FUTURE IP\'S AND COULD PUT CA INTO DUNNING.'},
  ip_note2:     {group:'IP Notes', label:'Approved & placed lock (reconnect pending)', vars:'TOTAL, DOWN, COUNT, PER', text:'I AM UNABLE TO CALL TO SET UP INSTALLMENT PLAN UNTIL SERVICE IS SCHEDULED FOR RECONNECT. APPROVED FOR TOTAL BAL OF {TOTAL} WITH {DOWN} DOWN AND {COUNT} INSTALLMENT(S) OF {PER}. IF/WHEN BP CALLS BACK PLEASE TAKE PAYMENT, GIVE COMMUNICATIONS, AND EMAIL COMMERCIALPAYMENTPLAN@ATMOSENERGY.COM TO HAVE IP SET UP. OFFER IS ONLY VALID UNTIL CA BILLS AGAIN (TERMS CHANGE) OR SERVICE IS INTERUPTED FOR ANY REASON.'},
  ip_note3:     {group:'IP Notes', label:'Quote left', vars:'TOTAL, DOWN, COUNT, PER', text:'LEFT QUOTE FOR ACCOUNT TOTAL OF {TOTAL}. {DOWN} DOWN, AND {COUNT} INSTALLMENT(S) OF {PER} ADVISED OFFER IS ONLY VALID UNTIL CA BILLS AGAIN (TERMS CHANGE) OR SERVICE IS INTERUPTED FOR ANY REASON. IF/WHEN BP CALLS BACK PLEASE TAKE PAYMENT, GIVE COMMUNICATIONS, AND EMAIL COMMERCIALPAYMENTPLAN@ATMOSENERGY.COM TO HAVE IP SET UP.'},
  ip_note4:     {group:'IP Notes', label:'Short summary', vars:'TOTAL, DOWN, COUNT, PER', text:'{TOTAL}. {DOWN} DOWN, AND {COUNT} INSTALLMENT(S) OF {PER}'}
};
function tpl(key, vars){
  const custom = DATA.templates && typeof DATA.templates[key]==='string' ? DATA.templates[key] : null;
  const text = custom!==null ? custom : TEMPLATE_DEFAULTS[key].text;
  vars = vars || {};
  return text.replace(/\{([A-Z_]+)\}/g, (m,k)=> (k in vars) ? vars[k] : m).trim();
}
function setNote(id, text){
  const el = document.getElementById(id);
  el.textContent = text;
  el.classList.toggle('pending', text.startsWith("ENTER"));
}

// clears every input/select in whichever BPEM sub-panel is currently active
document.getElementById('clearNotesPanel').addEventListener('click', ()=>{
  const panel = document.getElementById('sub-'+document.getElementById('caseType').value);
  if(!panel) return;
  panel.querySelectorAll('input, select, textarea').forEach(el=>{
    if(el.type==='checkbox' || el.type==='radio') el.checked = false;
    else el.value = '';
    el.dispatchEvent(new Event('input', {bubbles:true}));
    el.dispatchEvent(new Event('change', {bubbles:true}));
  });
  toast("Inputs cleared");
});

function refreshZC63(){
  const from = val('zc63_from'), to = val('zc63_to'), bal = val('zc63_bal'), inst = val('zc63_inst');
  const helper = inst ? `SET UP IP WITH ${Math.round(Number(inst))} FUTURE INSTALLMENTS` : "";
  if(bal===""){
    setNote('zc63_note1', "ENTER VALUES IN FROM CA, TO CA, AND BALANCE");
  } else {
    const n = Number(bal);
    setNote('zc63_note1', tpl('zc63_note1', {TYPE:n<0?"CREDIT":"DEBIT", BAL:money(bal), FROM:from, TO:to, HELPER:helper}));
  }
  setNote('zc63_note2', inst==="" ? tpl('zc63_note2') : tpl('zc63_note2_ip', {HELPER:helper}));
  setNote('zc63_note3', to==="" ? "ENTER VALUE IN TO CA" : tpl('zc63_note3', {TO:to}));
  setNote('zc63_note4', from==="" ? "ENTER VALUE IN FROM CA" : tpl('zc63_note4', {FROM:from}));
}
['zc63_from','zc63_to','zc63_bal','zc63_inst'].forEach(id=>document.getElementById(id).addEventListener('input', refreshZC63));

function refreshZD23(){
  const from = val('zd23_from'), to = val('zd23_to'), bal = val('zd23_bal');
  setNote('zd23_note1', bal==="" ? "ENTER VALUES IN FROM CA, TO CA, AND BALANCE" : tpl('zd23_note1', {BAL:money(bal), FROM:from, TO:to}));
}
['zd23_from','zd23_to','zd23_bal'].forEach(id=>document.getElementById(id).addEventListener('input', refreshZD23));

function refreshZD22(){
  const from = val('zd22_from'), total = Number(val('zd22_total')||0), written = Number(val('zd22_written')||0);
  const balance = total - written;
  document.getElementById('zd22_balance').textContent = money(balance);
  setNote('zd22_note1', from==="" ? "ENTER VALUES IN FROM CA AND BALANCE" : tpl('zd22_note1', {BAL:money(balance), FROM:from}));
}
['zd22_from','zd22_total','zd22_written'].forEach(id=>document.getElementById(id).addEventListener('input', refreshZD22));

function refreshZD26(){
  const bal = val('zd26_bal');
  setNote('zd26_note1', bal==="" ? "ENTER VALUE IN BALANCE" : tpl('zd26_note1', {BAL:money(bal)}));
}
document.getElementById('zd26_bal').addEventListener('input', refreshZD26);

const ACCT_TYPE_LABELS = {b:"BUILDER", p:"PROPERTY MANAGEMENT", n:"NATIONAL", l:"LLC", g:"LARGE", X:"NO OTHER ACTIVE"};
function refreshZP08(){
  const type = val('zp08_type'), from = val('zp08_from'), to = val('zp08_to'), bal = val('zp08_bal');
  const label = ACCT_TYPE_LABELS[type] || "";
  setNote('zp08_note1', type==="" ? "ENTER VALUES IN ACCOUNT TYPE, FROM CA, AND BALANCE" : tpl('zp08_note1', {BAL:money(bal), FROM:from, TYPE:label}));
  setNote('zp08_note2', to==="" ? "ENTER VALUES IN FROM CA, TO CA, AND BALANCE" : tpl('zp08_note2', {BAL:money(bal), FROM:from, TO:to}));
}
['zp08_type','zp08_from','zp08_to','zp08_bal'].forEach(id=>document.getElementById(id).addEventListener('input', refreshZP08));
document.getElementById('zp08_type').addEventListener('change', refreshZP08);

const FBCC_LABELS = {X:"PHONE NOT IN SERVICE", V:"LEFT VOICEMAIL", PTP:"CUSTOMER WILL PAY", PD:"CUSTOMER PAID BALANCE", r:"RESENT BILL", n:"NO ANSWER"};
function refreshFBCC(){
  const r = val('fbcc_result');
  setNote('fbcc_note1', r==="" ? "ENTER VALUE IN CALL RESULT" : tpl('fbcc_note1', {RESULT:FBCC_LABELS[r]}));
}
document.getElementById('fbcc_result').addEventListener('change', refreshFBCC);

function refreshLegacy(){
  const v = val('legacy_num');
  if(!v){
    document.getElementById('legacy_company').textContent = "—";
    document.getElementById('legacy_customer').textContent = "—";
    document.getElementById('legacy_premise').textContent = "—";
    return;
  }
  const company = v.slice(0,2);
  const customerRaw = v.slice(2,11);
  const premiseRaw = v.slice(11,18);
  document.getElementById('legacy_company').textContent = company || "—";
  document.getElementById('legacy_customer').textContent = customerRaw ? String(Number(customerRaw)) : "—";
  document.getElementById('legacy_premise').textContent = premiseRaw ? String(Number(premiseRaw)) : "—";
}
document.getElementById('legacy_num').addEventListener('input', refreshLegacy);

function refreshZB20(){ setNote('zb20_note1', tpl('zb20_note1', {})); }
function refreshDunning(){
  const bal = val('dun_bal');
  setNote('dun_note1', bal==="" ? "ENTER VALUE IN PAST DUE" : tpl('dun_note1', {BAL:money(bal)}));
  setNote('dun_note2', bal==="" ? "ENTER VALUE IN PAST DUE" : tpl('dun_note2', {BAL:money(bal)}));
}
document.getElementById('dun_bal').addEventListener('input', refreshDunning);

/* ================= IP NOTES TAB ================= */
const IP_INSTALLMENT_OPTIONS = [1,2,3,4,5,6,7,8,9,10,11,12,13,18,24];
const IP_OPTIONS_COLLAPSED_COUNT = 6;
let ipShowMore = false;
document.getElementById('ip_showMore').addEventListener('click', ()=>{
  ipShowMore = !ipShowMore;
  refreshIP();
});
document.querySelectorAll('[data-pct]').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const total = Number(val('ip_total')||0);
    document.getElementById('ip_down').value = (total*Number(btn.dataset.pct)).toFixed(2);
    refreshIP();
  });
});
document.getElementById('ip_callPlus').addEventListener('click', ()=> setTodayCalls(getTodayCalls()+1));
document.getElementById('ip_callMinus').addEventListener('click', ()=> setTodayCalls(Math.max(0,getTodayCalls()-1)));
document.getElementById('clearIpPanel').addEventListener('click', ()=>{
  ['ip_total','ip_down','ip_count'].forEach(id=>{
    const el = document.getElementById(id);
    el.value = '';
    el.dispatchEvent(new Event('input', {bubbles:true}));
  });
  ipShowMore = false;
  toast("Inputs cleared");
});
function refreshIP(){
  const total = Number(val('ip_total')||0);
  const downStr = val('ip_down');
  const down = Number(downStr||0);
  const remaining = total - down;
  document.getElementById('ip_remaining').textContent = money(remaining);
  const countStr = val('ip_count');
  const count = Number(countStr||0);
  const per = count>0 ? remaining/count : null;
  document.getElementById('ip_perInstallment').textContent = per!==null ? money(per) : "$0.00";

  const tbody = document.querySelector('#ipOptionsTable tbody');
  tbody.innerHTML = "";
  // keep the currently-selected row visible even when collapsed, so picking
  // a longer plan doesn't make it seem to vanish
  const expanded = ipShowMore || (count > IP_OPTIONS_COLLAPSED_COUNT && IP_INSTALLMENT_OPTIONS.includes(count));
  const visibleOptions = expanded ? IP_INSTALLMENT_OPTIONS : IP_INSTALLMENT_OPTIONS.slice(0, IP_OPTIONS_COLLAPSED_COUNT);
  visibleOptions.forEach(n=>{
    const amt = remaining/n;
    const tr = document.createElement('tr');
    tr.dataset.installments = n;
    tr.title = "Click to select " + n + " installments";
    tr.innerHTML = `<td class="${n===count?'match':''}">${n}</td><td class="right ${n===count?'match':''}">${money(amt)}</td>`;
    tbody.appendChild(tr);
  });
  document.getElementById('ip_showMore').textContent = ipShowMore ? "Show less" : "Show more";

  const total_s = money(total), down_s = money(down), per_s = per!==null?money(per):"$0.00";
  const blank = countStr==="" || total===0 && downStr==="" ;
  const missing = countStr==="";
  if(missing){
    ['ip_note1','ip_note2','ip_note3','ip_note4'].forEach(id=>setNote(id, "ENTER VALUES IN TOTAL BALANCE, DOWN PAYMENT, AND # OF PAYMENTS"));
  } else {
    const ipVars = {TOTAL:total_s, DOWN:down_s, COUNT:String(count), PER:per_s};
    setNote('ip_note1', tpl('ip_note1', ipVars));
    setNote('ip_note2', tpl('ip_note2', ipVars));
    setNote('ip_note3', tpl('ip_note3', ipVars));
    setNote('ip_note4', tpl('ip_note4', ipVars));
  }
}
['ip_total','ip_down','ip_count'].forEach(id=>document.getElementById(id).addEventListener('input', refreshIP));
document.querySelector('#ipOptionsTable tbody').addEventListener('click', e=>{
  const tr = e.target.closest('tr[data-installments]');
  if(!tr) return;
  document.getElementById('ip_count').value = tr.dataset.installments;
  refreshIP();
});

/* ================= WEEKLY / MONTHLY STATS TAB ================= */
// Stats are only published for the day before, so the daily-stats form opens on the previous
// weekday (Friday when it's Monday or the weekend), not on today.
function previousWorkday(){
  const d = new Date();
  do { d.setDate(d.getDate()-1); } while(d.getDay()===0 || d.getDay()===6);
  return toISODateLocal(d);
}
const exclBox = document.getElementById('ws_excl_box');
document.getElementById('ws_date').value = previousWorkday();
document.getElementById('ws_calls').placeholder = "auto";

// Loads whatever's already saved for a date into the form, so picking a past
// date (yours or a prior day you're going back to fill in) edits it in place
// instead of only ever adding today.
function loadWeeklyDateIntoForm(date){
  const entry = DATA.weekly.find(r=>r.date===date);
  const callsEntry = findCallsEntry(date);
  document.getElementById('ws_core').value = entry && entry.core!=null ? entry.core : "";
  document.getElementById('ws_noncore').value = entry && entry.nonCore!=null ? entry.nonCore : "";
  document.getElementById('ws_prod').value = entry && entry.prod!=null ? entry.prod : "";
  document.getElementById('ws_idle').value = entry && entry.idle!=null ? entry.idle : "";
  document.getElementById('ws_calls').value = entry && entry.calls!=null ? entry.calls : (callsEntry ? callsEntry.count : "");
  document.getElementById('ws_note').value = entry && entry.note ? entry.note : "";
  setExcl(entry && Array.isArray(entry.excl) ? entry.excl : [], !!(entry && Array.isArray(entry.excl)));
  syncExclVisibility();
}
document.getElementById('ws_date').addEventListener('change', ()=> loadWeeklyDateIntoForm(document.getElementById('ws_date').value));
loadWeeklyDateIntoForm(document.getElementById('ws_date').value);

function clearWeeklyForm(){
  ['ws_core','ws_noncore','ws_prod','ws_idle','ws_calls','ws_note'].forEach(id=> document.getElementById(id).value = "");
  setExcl([], false); syncExclVisibility();
}
document.getElementById('ws_note').addEventListener('input', syncExclVisibility);
exclBox.addEventListener('change', e=>{
  if(!e.target.closest('[data-excl]')) return;
  exclBox.dataset.chosen = '1'; exclBox.classList.remove('ask');
  document.getElementById('ws_note').dispatchEvent(new Event('input', {bubbles:true}));   // kicks the autosave
});
exclBox.addEventListener('click', e=>{
  const b = e.target.closest('[data-excl-preset]');
  if(!b) return;
  const presets = {all:STAT_KEYS, calls:['calls'], system:['core','nonCore','prod','idle'], none:[]};
  setExcl(presets[b.dataset.exclPreset], true);
  document.getElementById('ws_note').dispatchEvent(new Event('input', {bubbles:true}));
});
document.getElementById('ws_cancel').addEventListener('click', ()=>{
  clearTimeout(wsAutosaveTimer);
  document.getElementById('ws_date').value = previousWorkday();
  loadWeeklyDateIntoForm(previousWorkday());
});

// A day's note can "replace" specific stats (e.g. calls on a day you made none, or the tracking
// stats when the system was down). Those stats stay out of every average. entry.excl = ['core', ...]
const STAT_KEYS = ['core','nonCore','prod','idle','calls'];
function statExcluded(row, key){ return !!(row && Array.isArray(row.excl) && row.excl.includes(key)); }
function statVal(row, key){ return statExcluded(row, key) ? null : row[key]; }
function readExcl(){ return STAT_KEYS.filter(k=>{ const c = exclBox.querySelector(`[data-excl="${k}"]`); return c && c.checked; }); }
function setExcl(list, chosen){
  exclBox.querySelectorAll('[data-excl]').forEach(c=>{ c.checked = list.includes(c.dataset.excl); });
  exclBox.dataset.chosen = chosen ? '1' : '';
  exclBox.classList.remove('ask');
}
function syncExclVisibility(){ exclBox.hidden = val('ws_note')===''; }
function saveWeeklyDay(silent){
  const date = document.getElementById('ws_date').value;
  if(!date){ if(!silent) toast("Pick a date"); return; }
  const note = val('ws_note');
  const core = val('ws_core'), nonCore = val('ws_noncore'), prod = val('ws_prod'), idle = val('ws_idle'), callsOverride = val('ws_calls');
  const autoCalls = findCallsEntry(date);
  // a note must say which stats it replaces before an explicit save (None is a valid answer)
  if(!silent && note!=="" && !exclBox.dataset.chosen){
    exclBox.hidden = false; exclBox.classList.add('ask');
    exclBox.scrollIntoView({behavior:'smooth', block:'center'});
    toast("Choose which stats this note replaces (or None)");
    return;
  }
  // nothing entered yet for this date -- don't create a blank row on autosave
  if(silent && note==="" && core==="" && nonCore==="" && prod==="" && idle==="" && callsOverride==="") return;
  let entry = DATA.weekly.find(r=>r.date===date);
  if(!entry){ entry = {date}; DATA.weekly.push(entry); }
  // A note (OUT OF OFFICE, QPM BROKE, etc.) no longer wipes the day's stats --
  // it's possible to have made calls, or have other stats, on a day that
  // also needs a note (e.g. a system outage that didn't stop all work).
  if(note!==""){ entry.note = note; entry.excl = readExcl(); } else { delete entry.note; delete entry.excl; }
  entry.core = core!=="" ? Number(core) : null;
  entry.nonCore = nonCore!=="" ? Number(nonCore) : null;
  entry.prod = prod!=="" ? Number(prod) : null;
  entry.idle = idle!=="" ? parseIdleMinutes(idle) : null;
  entry.calls = callsOverride!=="" ? Number(callsOverride) : (autoCalls ? autoCalls.count : null);
  DATA.weekly.sort((a,b)=>a.date<b.date?-1:1);
  save(); renderWeeklyTable(); renderMonthlyTable();
  if(!silent) toast("Day saved to weekly log");
}
document.getElementById('ws_add').addEventListener('click', ()=> saveWeeklyDay(false));

let wsAutosaveTimer = null;
['ws_core','ws_noncore','ws_prod','ws_idle','ws_calls','ws_note'].forEach(id=>{
  document.getElementById(id).addEventListener('input', ()=>{
    clearTimeout(wsAutosaveTimer);
    wsAutosaveTimer = setTimeout(()=> saveWeeklyDay(true), 800);
  });
});
window.addEventListener('beforeunload', ()=>{ clearTimeout(wsAutosaveTimer); saveWeeklyDay(true); });
document.addEventListener('visibilitychange', ()=>{ if(document.visibilityState==='hidden'){ clearTimeout(wsAutosaveTimer); saveWeeklyDay(true); } });

// The workbook's WEEKLY!H (Call/Hr) values are Calls / 3 -- a fixed 3-hour
// call-time allotment per day, the same "/3" used in CALLS!H20 -- not calls
// divided by actual hours worked.
function callsPerHr(calls){
  return calls!=null ? Math.round((calls/3)*100)/100 : null;
}

function renderWeeklyTable(){
  const tbody = document.querySelector('#weeklyTable tbody');
  tbody.innerHTML = "";
  [...DATA.weekly].sort((a,b)=>b.date<a.date?-1:1).forEach(r=>{
    const tr = document.createElement('tr');
    tr.dataset.editDate = r.date;
    tr.title = "Click to edit this day";
    const cph = callsPerHr(r.calls);
    const noteCell = r.note ? `<span class="muted" style="font-style:italic;">${escapeHtml(r.note)}</span>` : "—";
    // stats the day's note replaces are shown struck through and left out of the averages
    const cell = (key, text)=> statExcluded(r,key) ? `<td class="right excl" title="Replaced by this day's note -- not counted in averages">${text}</td>` : `<td class="right">${text}</td>`;
    tr.innerHTML = `<td>${fmtDate(r.date)}</td>${cell('core', r.core!=null?r.core+"%":"—")}${cell('nonCore', r.nonCore!=null?r.nonCore+"%":"—")}${cell('prod', r.prod!=null?r.prod+"%":"—")}${cell('idle', r.idle!=null?(Math.round(r.idle*100)/100)+"m":"—")}${cell('calls', r.calls!=null?r.calls:"—")}${cell('calls', cph!=null?cph:"—")}<td>${noteCell}</td><td><button class="icon-btn" data-del-week="${r.date}">✕</button></td>`;
    tbody.appendChild(tr);
  });
}
document.querySelector('#weeklyTable tbody').addEventListener('click', e=>{
  if(e.target.closest('[data-del-week]')) return;
  const tr = e.target.closest('tr[data-edit-date]');
  if(!tr) return;
  document.getElementById('ws_date').value = tr.dataset.editDate;
  loadWeeklyDateIntoForm(tr.dataset.editDate);
  document.getElementById('ws_date').scrollIntoView({behavior:'smooth', block:'center'});
});
document.querySelector('#weeklyTable').addEventListener('click', e=>{
  const b = e.target.closest('[data-del-week]');
  if(!b) return;
  DATA.weekly = DATA.weekly.filter(r=>r.date!==b.dataset.delWeek);
  save(); refreshAll();
});

function renderMonthlyTable(){
  const tbody = document.querySelector('#monthlyTable tbody');
  tbody.innerHTML = "";
  const byMonth = {};
  DATA.weekly.forEach(r=>{
    const mk = monthKey(r.date);
    byMonth[mk] = byMonth[mk] || [];
    byMonth[mk].push(r);
  });
  // Total calls come straight from the Calls log, so a month shows up here even if it has no weekly stats
  const callTotals = {}, callDays = {};
  DATA.calls.forEach(r=>{
    const mk = monthKey(r.date);
    callTotals[mk] = (callTotals[mk]||0) + (r.count||0);
    callDays[mk] = (callDays[mk]||0) + 1;
    byMonth[mk] = byMonth[mk] || [];
  });
  Object.keys(byMonth).sort().reverse().forEach(mk=>{
    const rows = byMonth[mk];
    const avg = (key)=>{
      const vals = rows.map(r=>statVal(r,key)).filter(v=>v!=null);
      if(!vals.length) return null;
      return Math.round((vals.reduce((a,b)=>a+b,0)/vals.length)*100)/100;
    };
    const core = avg('core'), nonCore = avg('nonCore'), prod = avg('prod'), idle = avg('idle');
    let calls = avg('calls');
    // no weekly stats for the month -> fall back to the Calls log's own per-day average
    if(calls===null && callDays[mk]) calls = Math.round((callTotals[mk]/callDays[mk])*100)/100;
    const cphVals = rows.map(r=>statVal(r,'calls')!=null ? r.calls/3 : null).filter(v=>v!=null);
    const cph = cphVals.length ? Math.round((cphVals.reduce((a,b)=>a+b,0)/cphVals.length)*100)/100 : null;
    const [y,m] = mk.split("-");
    const label = new Date(Number(y), Number(m)-1, 1).toLocaleDateString(undefined,{month:'long', year:'numeric'});
    const total = callDays[mk] ? callTotals[mk] : null;
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${label}</td><td class="right"><b>${total!=null?total.toLocaleString():"—"}</b></td><td class="right">${callDays[mk]||"—"}</td><td class="right">${core!=null?core+"%":"—"}</td><td class="right">${nonCore!=null?nonCore+"%":"—"}</td><td class="right">${prod!=null?prod+"%":"—"}</td><td class="right">${idle!=null?idle+"m":"—"}</td><td class="right">${calls!=null?calls:"—"}</td><td class="right">${cph!=null?cph:"—"}</td>`;
    tbody.appendChild(tr);
  });
}

/* ================= PDD JOURNAL TAB ================= */
let currentPddYear = new Date().getFullYear();
document.getElementById('pdd_year').value = currentPddYear;
document.getElementById('pdd_switchYear').addEventListener('click', ()=>{
  currentPddYear = Number(document.getElementById('pdd_year').value)||currentPddYear;
  renderPdd();
});
document.getElementById('pdd_add').addEventListener('click', ()=>{
  const text = document.getElementById('pdd_entryText').value.trim();
  if(!text) return;
  const y = String(currentPddYear);
  DATA.pdd[y] = DATA.pdd[y] || [];
  DATA.pdd[y].push(text);
  DATA.pddLast = todayISO();
  document.getElementById('pdd_entryText').value = "";
  save(); renderPdd();
});
function renderPdd(){
  document.getElementById('pdd_currentYear').textContent = currentPddYear;
  document.getElementById('pdd_listTitle').textContent = `Entries — ${currentPddYear}`;
  const list = document.getElementById('pdd_list');
  list.innerHTML = "";
  const entries = DATA.pdd[String(currentPddYear)] || [];
  entries.forEach((text, idx)=>{
    const li = document.createElement('li');
    li.innerHTML = `<span>${escapeHtml(text)}</span> <button class="icon-btn" data-del-pdd="${idx}" style="margin-left:6px;">✕</button>`;
    list.appendChild(li);
  });
  if(!entries.length){
    list.innerHTML = `<li class="muted">No entries yet for ${currentPddYear}.</li>`;
  }
}
document.getElementById('pdd_list').addEventListener('click', e=>{
  const b = e.target.closest('[data-del-pdd]');
  if(!b) return;
  const y = String(currentPddYear);
  DATA.pdd[y].splice(Number(b.dataset.delPdd),1);
  save(); renderPdd();
});

/* ================= NOTES (freeform) ================= */
// reminders on notes: <input type="datetime-local"> value <-> ISO timestamp
function remindFromInput(id){
  const el = document.getElementById(id);
  const v = el && el.value;
  if(!v) return null;
  const d = new Date(v);
  return isNaN(d) ? null : d.toISOString();
}
function remindFromInput_el(el){
  const v = el && el.value;
  if(!v) return null;
  const d = new Date(v);
  return isNaN(d) ? null : d.toISOString();
}
function remindToInput(iso){
  if(!iso) return "";
  const d = new Date(iso);
  if(isNaN(d)) return "";
  const p = n=>String(n).padStart(2,'0');
  return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
}
function remindLabel(iso){
  return new Date(iso).toLocaleString(undefined, {weekday:'short', month:'short', day:'numeric', hour:'numeric', minute:'2-digit'});
}
function formatNoteTs(iso){
  const d = new Date(iso);
  return d.toLocaleString(undefined, {month:'short', day:'numeric', year:'numeric', hour:'numeric', minute:'2-digit'});
}
let editingNoteTs = null;
function renderNotes(){
  const q = document.getElementById('np_search').value.trim().toLowerCase();
  const list = document.getElementById('np_list');
  list.innerHTML = "";
  const notes = [...DATA.notes].sort((a,b)=> b.ts<a.ts?-1:1);
  const filtered = q ? notes.filter(n=>n.text.toLowerCase().includes(q)) : notes;
  filtered.forEach(n=>{
    const li = document.createElement('li');
    li.style.marginBottom = "14px";
    if(n.ts === editingNoteTs){
      li.innerHTML = `<textarea data-edit-note-box="${n.ts}" style="min-height:70px;">${escapeHtml(n.text)}</textarea>
        <label style="margin-top:8px;">Remind me <span class="muted">(optional)</span></label>
        <input type="datetime-local" data-edit-remind="${n.ts}" value="${remindToInput(n.remind)}">
        <div style="display:flex;gap:6px;margin-top:6px;">
          <button class="btn small primary" data-save-note="${n.ts}">Save</button>
          <button class="btn small ghost" data-cancel-note="1">Cancel</button>
        </div>`;
    } else {
      const bell = n.remind ? `<span class="note-bell ${n.reminded?'done':'due'}" title="${n.reminded?'Reminder already fired':'Reminder set'}">🔔 ${n.reminded?'reminded':remindLabel(n.remind)}</span>` : '';
      li.innerHTML = `<div class="note-box" style="margin-top:0;">${escapeHtml(n.text)}</div>
        <div class="muted" style="font-size:11px;margin-top:4px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          ${formatNoteTs(n.ts)} ${bell}
          <button class="icon-btn" data-note-pdd="${n.ts}" title="Log this to the PDD journal">📓</button>
          <button class="icon-btn" data-edit-note="${n.ts}" title="Edit">✎</button>
          <button class="icon-btn" data-del-note="${n.ts}" title="Delete">✕</button>
        </div>`;
    }
    list.appendChild(li);
  });
  if(!filtered.length){
    list.innerHTML = `<li class="muted">${q ? "No notes match." : "No notes yet -- jot one down above."}</li>`;
  }
}
function addNote(){
  const ta = document.getElementById('np_text');
  const text = ta.value.trim();
  if(!text) return;
  const note = {ts: new Date().toISOString(), text};
  const remind = remindFromInput('np_remind');
  if(remind){ note.remind = remind; note.reminded = false; }
  DATA.notes.push(note);
  ta.value = "";
  if(document.getElementById('np_remind')) document.getElementById('np_remind').value = "";
  save(); renderNotes();
  toast(remind ? "Note added with reminder" : "Note added");
}
document.getElementById('np_add').addEventListener('click', addNote);
document.getElementById('np_text').addEventListener('keydown', e=>{
  if(e.key==='Enter' && (e.ctrlKey||e.metaKey)){ e.preventDefault(); addNote(); }
});
document.getElementById('np_search').addEventListener('input', renderNotes);
document.getElementById('np_list').addEventListener('click', e=>{
  const del = e.target.closest('[data-del-note]');
  if(del){
    DATA.notes = DATA.notes.filter(n=>n.ts!==del.dataset.delNote);
    save(); renderNotes();
    return;
  }
  const edit = e.target.closest('[data-edit-note]');
  if(edit){
    editingNoteTs = edit.dataset.editNote;
    renderNotes();
    return;
  }
  const cancel = e.target.closest('[data-cancel-note]');
  if(cancel){
    editingNoteTs = null;
    renderNotes();
    return;
  }
  const saveBtn = e.target.closest('[data-save-note]');
  if(saveBtn){
    const ts = saveBtn.dataset.saveNote;
    const box = document.querySelector(`[data-edit-note-box="${ts}"]`);
    const text = box.value.trim();
    if(!text) return;
    const n = DATA.notes.find(x=>x.ts===ts);
    if(n){
      n.text = text;
      const rem = remindFromInput_el(document.querySelector(`[data-edit-remind="${ts}"]`));
      if(rem){ if(rem !== n.remind) n.reminded = false; n.remind = rem; } else { delete n.remind; delete n.reminded; }
    }
    editingNoteTs = null;
    save(); renderNotes();
    toast("Note updated");
  }
});
document.getElementById('np_copyall').addEventListener('click', ()=>{
  const q = document.getElementById('np_search').value.trim().toLowerCase();
  const notes = [...DATA.notes].sort((a,b)=> b.ts<a.ts?-1:1).filter(n=> !q || n.text.toLowerCase().includes(q));
  copyText(notes.map(n=>`[${formatNoteTs(n.ts)}] ${n.text}`).join("\n\n"));
});

/* ================= EXPORT (copy-paste back into the workbook) ================= */
function excelDate(iso){
  if(!iso) return "";
  const [y,m,d] = iso.split("-");
  return `${Number(m)}/${Number(d)}/${Number(y)}`;
}
function excelTimeFromMinutes(mins){
  if(mins===null||mins===undefined) return "";
  const h = Math.floor(mins/60), m = Math.floor(mins%60), s = Math.round((mins%1)*60);
  return `${h}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}
function excelFraction(pct){ // 77.63 (%) -> 0.7763 (fraction, matching the sheet's storage)
  return (pct===null||pct===undefined) ? "" : (pct/100).toFixed(4);
}

function buildTimesheetExport(fromDate, toDate){
  return DATA.timesheet
    .filter(r => (!fromDate || r.date>=fromDate) && (!toDate || r.date<=toDate))
    .sort((a,b)=>a.date<b.date?-1:1)
    .map(r=>{
      const lOut = parseHM(r.lunchOut), lIn = parseHM(r.lunchIn);
      const lunchLen = (lOut!==null && lIn!==null) ? (lIn-lOut) : "";
      const clockInCell = r.clockIn || r.note || "";
      const clockOutCell = r.clockOut || r.note || "";
      return [
        excelDate(r.date), excelDate(r.date),
        r.shiftHr??"", r.shiftMin??"",
        clockInCell, r.lunchOut||"", lunchLen, r.lunchIn||"",
        clockOutCell,
        "", "",
        r.break1||"", r.break2||"",
        "", ""
      ].join("\t");
    }).join("\n");
}

function buildWeeklyExport(fromDate, toDate){
  const byDate = {};
  DATA.weekly.forEach(r=>{ byDate[r.date] = Object.assign({}, r); });
  DATA.calls.forEach(r=>{
    if(!byDate[r.date]) byDate[r.date] = {date:r.date};
    if(byDate[r.date].calls==null) byDate[r.date].calls = r.count;
  });
  return Object.values(byDate)
    .filter(r => (!fromDate || r.date>=fromDate) && (!toDate || r.date<=toDate))
    .sort((a,b)=>a.date<b.date?-1:1)
    .map(r=>{
      // A note only replaces the exported row's numbers (matching how the
      // real spreadsheet's cells work -- text instead of a number) when
      // there are no actual stats entered for the day. If real stats were
      // also entered alongside the note, the numbers export as normal.
      const hasStats = STAT_KEYS.some(k=>statVal(r,k)!=null);
      if(r.note && !hasStats){
        return [excelDate(r.date), excelDate(r.date), r.note, "", "", "", "", ""].join("\t");
      }
      // stats the note replaces export as the note's text (like the real sheet's text-instead-of-number
      // cells), so the workbook's own averages skip them too
      const t = k => statExcluded(r,k) ? r.note : null;
      return [
        excelDate(r.date), excelDate(r.date),
        t('core') ?? excelFraction(r.core), t('nonCore') ?? excelFraction(r.nonCore), t('prod') ?? excelFraction(r.prod),
        t('idle') ?? excelTimeFromMinutes(r.idle),
        t('calls') ?? (r.calls ?? ""),
        t('calls') ?? (r.calls!=null ? (r.calls/3).toFixed(2) : "")
      ].join("\t");
    }).join("\n");
}

function buildPddExport(year){
  const entries = DATA.pdd[String(year)] || [];
  return [String(year), ...entries].join("\n");
}

document.getElementById('exp_ts_go').addEventListener('click', ()=>{
  document.getElementById('exp_ts_out').value = buildTimesheetExport(
    document.getElementById('exp_ts_from').value, document.getElementById('exp_ts_to').value);
});
document.getElementById('exp_wk_go').addEventListener('click', ()=>{
  document.getElementById('exp_wk_out').value = buildWeeklyExport(
    document.getElementById('exp_wk_from').value, document.getElementById('exp_wk_to').value);
});
document.getElementById('exp_pdd_go').addEventListener('click', ()=>{
  const y = Number(document.getElementById('exp_pdd_year').value) || new Date().getFullYear();
  document.getElementById('exp_pdd_out').value = buildPddExport(y);
});

/* ================= BACKUP / RESTORE ================= */
document.getElementById('exportBtn').addEventListener('click', ()=>{
  const blob = new Blob([JSON.stringify(DATA,null,2)], {type:"application/json"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = `collections-workbench-backup-${todayISO()}.json`;
  a.click();
  URL.revokeObjectURL(url);
});
document.getElementById('importBtn').addEventListener('click', ()=> document.getElementById('importFile').click());
document.getElementById('importFile').addEventListener('change', (e)=>{
  const file = e.target.files[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = ()=>{
    try{
      const parsed = JSON.parse(reader.result);
      DATA = Object.assign(loadData(), parsed);
      save(); applyTheme(); refreshAll();
      if(window.WorkbenchThemes) window.WorkbenchThemes.reload();
      toast("Backup restored");
    }catch(err){ toast("Invalid backup file"); }
  };
  reader.readAsText(file);
  e.target.value = "";
});

/* ================= INIT ================= */
function refreshAll(){
  loadTodayIntoForm();
  updateClockStatus();
  renderTimesheetTable();
  refreshCalls();
  refreshZC63(); refreshZD23(); refreshZD22(); refreshZD26(); refreshZP08(); refreshFBCC(); refreshLegacy(); refreshDunning(); refreshZB20();
  refreshIP();
  renderWeeklyTable();
  renderMonthlyTable();
  renderPdd();
  renderNotes();
  refreshDashboard();
  if(!document.getElementById('exp_pdd_year').value) document.getElementById('exp_pdd_year').value = new Date().getFullYear();
  document.getElementById('exp_ts_out').value = buildTimesheetExport("", "");
  document.getElementById('exp_wk_out').value = buildWeeklyExport("", "");
  document.getElementById('exp_pdd_out').value = buildPddExport(document.getElementById('exp_pdd_year').value);
}
applyTheme();
tickClock();
refreshAll();
