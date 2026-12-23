function checkJob() {
  const advert = document.querySelector("textarea").value.toLowerCase();
  const fee = "Be very wary of paying to get a job.";
  const email = "Free email: check with the company.";
  const secret = "Never share this with a recruiter.";
  const money = "Money sent this way is hard to get back.";
  const coin = "Be wary of jobs asking you to send crypto.";
  const signs = {
    "registration fee": fee, "application fee": fee,
    "admin fee": fee, "training fee": fee,
    "visa fee": fee, "processing fee": fee,
    "deposit": fee, "send money": fee,
    "e-wallet": money, "western union": money,
    "crypto": coin, "cryptocurrency": coin, "bitcoin": coin,
    "@gmail.com": email, "@yahoo.com": email,
    "bank pin": secret, "otp": secret
  };
  const found = Object.keys(signs).filter(sign => {
    const start = sign.startsWith("@") ? "" : "\\b";
    return new RegExp(start + sign.replace(".", "\\.") + "s?\\b").test(advert);
  });
  const result = document.getElementById("result");
  result.style.whiteSpace = "pre-line";
  result.style.color = found.length > 0 ? "#ff5c57" : "orange";

  if (advert.trim() === "") {
    result.textContent = "Paste an advert first.";
  } else if (found.length > 0) {
    result.textContent =
      "Warning signs found: " + found.length + "\n\n" +
      found.map(s => "⚠️ " + s + ": " + signs[s]).join("\n\n") +
      "\n\nWhat to do now:\n" +
      "• Don't pay or share personal details.\n" +
      "• Contact the company using details you find yourself.\n" +
      "• Already paid? Call your bank or payment service now.\n" +
      "• Report the advert where you saw it.";
  } else {
    result.textContent = "No listed signs found. This does NOT mean it's safe.\n• Contact the company using details you find yourself.\n• Never pay to apply.\n• Don't send ID or bank details until you've verified.";
  }
}

async function readPoster(input) {
  const file = input.files[0];
  if (!file) return;
  const status = document.getElementById("status");
  const box = document.querySelector("textarea");
  box.value = "";
  document.getElementById("result").textContent = "";
  status.textContent = "Reading poster, please wait...";
  try {
    const bitmap = await createImageBitmap(file);
    const canvas = document.createElement("canvas");
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    canvas.getContext("2d").drawImage(bitmap, 0, 0);
    const { data } = await Tesseract.recognize(canvas, "eng");
    box.value = data.text;
    status.textContent = "Check the words, then tap Check this job.";
  } catch (error) {
    status.textContent = "Couldn't read it. Type or paste the text instead.";
  }
}

function clearAll() {
  document.querySelector("textarea").value = "";
  document.getElementById("result").textContent = "";
  document.getElementById("status").textContent = "";
  document.querySelector("input[type=file]").value = "";
}

function shareApp() {
  const message = "Check job adverts for scam signs with JobShield: " + location.href;
  window.open("https://wa.me/?text=" + encodeURIComponent(message));
}
