import { bot } from "../config/bot";

bot.hears("Mode Posting", (ctx) => {
  ctx.reply("Kalau mau posting, ketik /posting");
});

bot.hears("Mode Lihat", (ctx) => {
  ctx.reply("Lihat 5 postingan terakhir, ketik /lihat");
});

bot.hears("/lihat", async (ctx) => {
  const response = await fetch(
    "https://p3nc3ts.vercel.app/api/posts?cursor=8c9bd6da-8567-49c7-a540-4a5d45b6926c",
    {
      method: "GET",
    },
  );
  const { data }: any = await response.json();
  const sliced = data.posts.slice(0, 5);

  sliced.forEach((post: any) => {
    ctx.replyWithPhoto(
      "https://pqdfyomuiokzunlhzlrk.supabase.co/storage/v1/object/public/post-media/" +
        post.photo,
      {
        caption: `
Author: 
${post.author.name}

Content:
${post.content}

Created At: ${new Date(post.createdAt).toLocaleString("sv-SE")} 
Likes: ${post._count.likes}
      `,
      },
    );
  });
});

bot.telegram.setMyCommands([
  { command: "/help", description: "Bantuan penggunaan bot" },
  { command: "/posting", description: "Buat postingan baru" },
  { command: "/lihat", description: "Lihat 5 postingan terbaru" },
]);
