/* The We Cheffes quote form. To use another Typeform, change this link. */
const TYPEFORM_URL = "https://mt3g6vawe1g.typeform.com/to/Rg9NVVG0";

{
  const frame = document.createElement("iframe");
  frame.src = TYPEFORM_URL;
  frame.title = document.documentElement.lang === "pt-PT" ? "Formulário de pedido de orçamento" : "Quote request form";
  document.getElementById("typeform").prepend(frame);
}
