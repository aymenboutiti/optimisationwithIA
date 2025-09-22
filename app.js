;(function(){
var plans = [
{ id: "basic", title: "Basic", subtitle: "For personal projects", price: 9.99, period: "/month", features: ["1 GB storage", "Email support", "All core features"], badge: "Good start", primaryCta: "Start trial", secondaryCta: "Learn more" },
{ id: "pro", title: "Pro", subtitle: "Best for growing teams", price: 24.99, period: "/month", features: ["50 GB storage", "Priority support", "Advanced analytics", "Unlimited projects"], badge: "Most popular", primaryCta: "Get Pro", secondaryCta: "Talk to us" },
{ id: "enterprise", title: "Enterprise", subtitle: "Security and scale", price: 99.0, period: "/month", features: ["Custom storage", "Dedicated manager", "SAML SSO", "Uptime SLA"], badge: "Custom", primaryCta: "Contact sales", secondaryCta: "Compare" }
];

var root = document.getElementById("pricing-root");
var tpl = document.getElementById("pricing-card-template");
if(!root || !tpl) return;

plans.forEach(function(plan){
var node = tpl.content.cloneNode(true);
var card = node.querySelector(".pricing-card");
card.setAttribute("data-plan-id", plan.id);

var badge = node.querySelector("[data-badge]");
if(plan.badge){ badge.style.display = "inline-block"; badge.textContent = plan.badge; }

node.querySelector("[data-title]").textContent = plan.title;
node.querySelector("[data-subtitle]").textContent = plan.subtitle;
node.querySelector("[data-price]").textContent = "$" + plan.price.toFixed(2);
node.querySelector("[data-period]").textContent = " " + plan.period;

var ul = node.querySelector("[data-features]");
plan.features.forEach(function(f){
var li = document.createElement("li");
var icon = document.createElement("span");
icon.className = "check";
icon.textContent = "✓";
li.appendChild(icon);
var text = document.createElement("span");
text.textContent = f;
li.appendChild(text);
ul.appendChild(li);
});

var primaryBtn = node.querySelector("[data-primary-cta]");
var secondaryBtn = node.querySelector("[data-secondary-cta]");
primaryBtn.textContent = plan.primaryCta || primaryBtn.textContent;
secondaryBtn.textContent = plan.secondaryCta || secondaryBtn.textContent;

function handleClick(btn, kind){
if(btn.hasAttribute("disabled")) return;
btn.setAttribute("disabled", "true");
btn.textContent = kind === "primary" ? "Processing…" : "Opening…";
setTimeout(function(){
btn.removeAttribute("disabled");
btn.textContent = kind === "primary" ? (plan.primaryCta || "Choose plan") : (plan.secondaryCta || "Contact sales");
console.log("CTA:", kind, "plan:", plan.id);
alert((kind === "primary" ? "Selected" : "Action") + " — " + plan.title);
}, 900);
}

primaryBtn.addEventListener("click", function(){ handleClick(primaryBtn, "primary"); });
secondaryBtn.addEventListener("click", function(){ handleClick(secondaryBtn, "secondary"); });

root.appendChild(node);
});
})();


