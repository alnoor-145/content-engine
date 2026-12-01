# claude.ai-তে skill যোগ করার নিয়ম (একটাই skill)

এখন সব ভিডিওর জন্য **একটাই skill**: `al-nur-video-studio.zip`। আগের সব skill এর ভেতরে অংশ হিসেবে আছে। স্ক্রিপ্ট দেখে এটা নিজেই ঠিক করে কোন ধরনের ভিডিও হবে: ডকুমেন্টারি, এক্সপ্লেইনার, গল্প/কার্টুন, প্রোমো, আর্ট-স্টাইল ইত্যাদি।

1. claude.ai → Settings → Capabilities → "Code execution and file creation" চালু করুন।
2. একই পেজের Skills অংশে আগের আলাদা skill-গুলো মুছে দিন: `al-nur-channel`, `diagram-explainer-style`, `bangla-documentary-explainer`, `bangla-character-video`, `video-animation-director` (আর পুরনো যা যা আপলোড করেছিলেন)।
3. "Upload skill" → `al-nur-video-studio.zip` বেছে নিন। শুধু এটাই।
4. Free plan-এ Skills অপশন না দেখালে: নতুন chat-এর শুরুতে zip-এর ভেতরের `SKILL.md` আপলোড বা পেস্ট করে বলুন "এই নিয়ম মেনে চলো"।

মনে রাখবেন:
- chat-এ MP4 রেন্ডার হয় না। সেখানে দৃশ্য-পরিকল্পনা, কোড, টাইটেল, বিবরণ, ট্যাগ আর থাম্বনেইল পাবেন।
- ভিডিও রেন্ডার হবে Claude Code-এ (`D:\claude folder`)। সেখানে skill-টা আছে `.claude\skills\al-nur-video-studio` ফোল্ডারে।
- সব ভিডিওর নিয়ম: নিচে শব্দে শব্দে CC থাকবে, প্রতিটা কথার সাথে তার ছবি/অ্যানিমেশন আসবে, আর এক জায়গা থেকে আরেক জায়গার কথায় লাইন-সিগন্যাল দেখাবে। একই শব্দ পর্দায় দুবার লেখা থাকবে না।
