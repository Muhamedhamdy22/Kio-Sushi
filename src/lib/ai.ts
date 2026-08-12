export async function getAIResponse(message: string) {
  const normalizedMessage = message.toLowerCase();

  // detect Arabic characters
  const hasArabic = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/.test(message);

  // helper to return Arabic or English text
  const t = (en: string, ar: string) => (hasArabic ? ar : en);

  if (normalizedMessage.includes("allergen") || normalizedMessage.includes("gluten") || /الحساسية|جلوتين/.test(message)) {
    return t(
      "Many dishes can be adapted for gluten-free dining. Let me know what ingredients you avoid, and I can suggest the safest options. Please confirm with the host team for final preparation details.",
      "يمكن تكييف العديد من الأطباق لتكون خالية من الغلوتين. أخبرني بالمكونات التي تتجنبها وسأقترح الخيارات الأكثر أمانًا. يرجى التأكد من فريق المضيف للتحضيرات النهائية."
    );
  }

  if (normalizedMessage.includes("reserve") || normalizedMessage.includes("table") || /حجز|حجزت|حجز؟/.test(message)) {
    return t(
      "I can help you reserve a table for your preferred date and guest count. Share your ideal time and I’ll guide you through the booking form.",
      "أستطيع مساعدتك في حجز طاولة للتاريخ وعدد الضيوف الذي تفضله. أخبرني بالوقت والعدد وسأرشدك خلال نموذج الحجز."
    );
  }

  if (normalizedMessage.includes("recommend") || normalizedMessage.includes("best") || /ممكن تنصح|أنصح|أفضل/.test(message)) {
    return t(
      "For a premium first visit, I recommend the Artisan Sashimi Flight, Midnight Dragon Roll, and House Junmai Sake. If you prefer lighter flavors, the Imperial Citrus Roll is a standout.",
      "لزيارة مميزة أنصح بتجربة طبق الساشيمي المختار، رول Midnight Dragon، وSake Junmai المنزلية. إذا أردت نكهات أخف فـImperial Citrus Roll خيار ممتاز."
    );
  }

  if (normalizedMessage.includes("vegan") || normalizedMessage.includes("vegetarian") || /نباتي|نباتية/.test(message)) {
    return t(
      "I can suggest vegetarian-friendly choices like Truffle Edamame and Crispy Agedashi Tofu. If you want, I can also help exclude fish sauce and dairy where possible.",
      "أستطيع اقتراح خيارات مناسبة للنباتيين مثل Truffle Edamame وCrispy Agedashi Tofu. إذا رغبت، أستطيع أيضًا المساعدة في استبعاد صلصة السمك ومنتجات الألبان حيث أمكن."
    );
  }

  return t(
    "Thank you. I’m ready to help with menu questions, ingredient details, and reservations. If you want a recommendation, tell me your preferences or dietary needs.",
    "شكرًا. أنا هنا لمساعدتك في أسئلة القائمة، مكونات الأطباق، والحجوزات. إذا أردت توصية أخبرني بتفضيلاتك أو القيود الغذائية."
  );
}