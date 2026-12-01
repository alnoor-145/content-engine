রেন্ডার করার নিয়ম
১. কম্পিউটারে Node.js (LTS) ইনস্টল করা থাকতে হবে: nodejs.org
২. zip খুলে ফোল্ডারে ঢোকো (যেমন D:\claude folder\gas-price-documentary), ঠিকানার বারে cmd লিখে Enter চাপো
৩. প্রথমবার: npm install
৪. দেখতে চাইলে: npx remotion studio
৫. রেন্ডার: npx remotion render src/index.ts Main out/video.mp4
ভিডিও তৈরি হবে out/video.mp4 নামে।
লেখা বা সময় বদলাতে: src/scenes.json খুলে বদলাও, তারপর আবার ৫ নম্বর ধাপ।

থাম্বনেইল বানাতে:
  npx remotion still src/index.ts ThumbYouTube out/thumb-youtube.png
  npx remotion still src/index.ts ThumbReel out/thumb-reel.png

প্রতি শব্দের মোশন (স্টিকার, ক্যামেরা ঝাঁকি, ফ্ল্যাশ, চরিত্রের প্রতিক্রিয়া):
  src/keywords.json-এ শব্দ → আইকন/ইফেক্ট লেখা আছে। নতুন শব্দ যোগ করে চালাও:
  node tools/build-wordfx.mjs      (src/wordfx.json আবার বানায়)
  node tools/check-gaps.mjs        (কোথাও ১.৫ সেকেন্ডের বেশি "কিছু ঘটছে না" থাকলে দেখায়)

পোস্ট করার লেখা (টাইটেল, বর্ণনা, ট্যাগ): PUBLISH.md
SRT-তে যা ঠিক করা হয়েছে: corrections.json
