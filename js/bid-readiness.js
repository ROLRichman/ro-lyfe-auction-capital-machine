/* RO'Lyfe plain-language bid and cash readiness. Planning only; no lender approval. */
(function(root){
"use strict";
const num=v=>Math.max(0,Number.isFinite(Number(v))?Number(v):0);
const money=v=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:2}).format(v);
function calculate(x={}){
 const price=num(x.price), deposit=num(x.deposit), fee=num(x.fee), closing=num(x.closing), rehab=num(x.rehab), holding=num(x.holding), reserve=num(x.reserve), cash=num(x.cash);
 const purchaseLoan=x.cashOnly?0:Math.min(Math.max(0,price-deposit),num(x.purchaseLoan)), rehabLoan=x.cashOnly?0:Math.min(rehab,num(x.rehabLoan)), upfront=Math.min(rehab,num(x.upfront)), proof=num(x.proof);
 const creditedDeposit=Math.min(price,deposit), excessDeposit=Math.max(0,deposit-price);
 const requestedFunding=purchaseLoan+rehabLoan, projectCost=price+fee+closing+rehab+holding;
 const buyerPurchaseCash=Math.max(0,price-purchaseLoan), closingCash=Math.max(0,buyerPurchaseCash-creditedDeposit)+closing;
 const rehabCash=rehab-rehabLoan, rehabLiquidity=Math.max(rehabCash,upfront);
 const bidCash=deposit+fee, transactionCash=bidCash+closingCash+rehabCash+holding;
 const reserveTarget=bidCash+closingCash+rehabLiquidity+holding+reserve;
 const liquidityTarget=Math.max(reserveTarget,proof), gap=Math.max(0,liquidityTarget-cash);
 const noLoanTarget=deposit+fee+Math.max(0,price-creditedDeposit)+closing+rehab+holding+reserve;
 const invalid=(deposit>price&&price>0)||(!x.cashOnly&&(num(x.purchaseLoan)>Math.max(0,price-deposit)||num(x.rehabLoan)>rehab));
 return {price,deposit,fee,closing,rehab,holding,reserve,cash,purchaseLoan,rehabLoan,requestedFunding,projectCost,bidCash,closingCash,rehabCash,rehabLiquidity,transactionCash,reserveTarget,proof,liquidityTarget,gap,noLoanTarget,excessDeposit,invalid,complete:price>0&&x.depositKnown===true&&x.termsKnown===true&&x.deposit!==""&&x.deposit!=null,approved:x.approved===true,cashOnly:x.cashOnly===true};
}
root.ROLyfeBidReadiness={calculate,money};
const fields=[
 ["price","Expected winning bid / home purchase price","What you expect to pay, not the estimated after-repair value."],
 ["deposit","Auction deposit / earnest money","Enter the actual required amount. Assumes credited toward purchase if you close."],
 ["fee","Nonrefundable registration / auction fees","Fees not credited toward purchase; do not repeat fees entered below."],
 ["closing","Closing costs you pay","Title, taxes, lender fees and other cash closing expenses not financed."],
 ["rehab","Total repair budget","Estimated cost to complete the repairs."],
 ["holding","Other cash costs","Insurance, utilities, holding costs and other unfinanced expenses."],
 ["purchaseLoan","Estimated lender funding at closing","Purchase portion expected at closing, not an approval."],
 ["rehabLoan","Estimated lender repair funding","Later draws may require you to pay contractors first."],
 ["upfront","Repairs you may need to pay before reimbursement","Peak total repair cash tied up at one time, including your own contribution and unreimbursed advances. Enter the highest amount needed under the actual draw schedule."],
 ["reserve","Extra emergency / lender-required cash reserve","Cash held back, not an additional purchase cost."],
 ["proof","Minimum proof-of-funds amount (if required)","Separate auction liquidity threshold. Verify acceptable evidence; not automatically an additional cost."],
 ["cash","Cash you have available","Uncommitted cash you can actually use."]
];
const example={price:110000,deposit:11000,fee:500,closing:8000,rehab:50000,holding:7000,purchaseLoan:88000,rehabLoan:40000,upfront:15000,reserve:5000,proof:0,cash:25000,depositKnown:false,termsKnown:false,approved:false,cashOnly:false};
function mount(host){
 if(!host||host.dataset.brMounted)return;host.dataset.brMounted="1";
 const demo=host.dataset.mode==="demo";let exampleMode=demo;const q=s=>host.querySelector(s);
 host.innerHTML='<div class="br-panel"><div class="br-kicker">RO’Lyfe · Auction cash readiness</div><h2>How much money do I need?</h2><p>See what the home costs, what you need to bid, what funding you may request, and the total cash to have ready. Enter official auction requirements or load a fictional example.</p><div class="br-example-note" role="status"></div><div class="br-grid br-quick" aria-label="Quick cash summary"></div><div class="br-actions"><button type="button" data-br-example>Load illustrated example</button>'+(!demo?'<button type="button" data-br-import>Copy current deal numbers</button>':'')+'<button type="button" data-br-clear>Clear</button></div><h3>1. Enter your numbers</h3><p>White boxes are editable. Enter dollars, or use 0 when a cost does not apply. Example amounts are hints only, not filled values.</p><div class="br-grid br-inputs">'+fields.map(([key,label,help],index)=>'<label><span class="br-step">FIELD '+(index+1)+'</span><span>'+label+' ($)</span><input type="number" min="0" step="any" inputmode="decimal" placeholder="e.g. '+Number(example[key]).toLocaleString("en-US")+'" data-br-field="'+key+'" aria-label="'+label+'"><small>'+help+'</small></label>').join("")+'</div><div class="br-checks"><label><input type="checkbox" data-br-check="depositKnown"> I verified the deposit amount (including $0 if no deposit).</label><label><input type="checkbox" data-br-check="termsKnown"> I verified auction terms, timing and financing eligibility.</label><label><input type="checkbox" data-br-check="approved"> Financing approval and funding timing confirmed by lender.</label><label><input type="checkbox" data-br-check="cashOnly"> Auction requires cash / financing not permitted.</label></div><p class="br-note">Seller reserve means the seller’s minimum acceptable price. It is NOT your cash reserve. Deposit, registration fee and seller reserve are different. Confirm whether deposits are refundable, credited, due before bidding or due after winning.</p><h3>2. Review your estimated cash and funding needs</h3><div class="br-grid br-results"></div><div class="br-status" role="status"></div><div class="br-illustration"><h3>Where the estimated cash goes</h3><div class="br-bars"></div><p>Deposit credited toward purchase is counted once. Extra reserve is money to hold, not money to spend. Proof of funds may require a higher available balance.</p></div><p class="br-note">Planning only. RO’Lyfe arranges potential funding through lending partners; no amount is promised. Verify lender cash-to-close, draw schedule, auction deadlines, title, fees and reserve requirements. The model assumes the entered purchase loan funds at closing, the deposit is credited, and no overlapping costs. Do not bid based solely on this tool.</p><div class="br-cta"><h3>3. Connect with RO’Lyfe</h3><p>Have a property or need help structuring your financing? Request a real estate funding review. Our team can help you prepare a scenario for an appropriate lending partner. Your calculator entries are not automatically submitted; provide the details you choose in the funding request.</p><a class="br-cta-link" href="https://form.jotform.com/252063354378055" target="_blank" rel="noopener noreferrer">Request real estate funding ↗</a> <a class="br-cta-link" href="https://richman-rootoflyfe.zohobookings.com/4699692000000050014" target="_blank" rel="noopener noreferrer">Book a consultation ↗</a></div></div>';
 const outs=[["price","How much is the home?"],["bidCash","Cash to have ready for auction deposit + fees"],["requestedFunding","Estimated funding to request from RO’Lyfe / lender"],["closingCash","Additional cash at closing (after deposit)"],["rehabCash","Your repair contribution"],["rehabLiquidity","Repair cash to have available (including advances)"],["holding","Other cash costs"],["reserve","Extra cash reserve to keep"],["transactionCash","Estimated cash spent if funded"],["reserveTarget","Total cash reserve needed if funded"],["proof","Separate proof-of-funds threshold"],["liquidityTarget","TOTAL CASH TO HAVE READY"],["cash","Cash you have available"],["gap","Additional cash you need to find"],["noLoanTarget","Cash target if no financing is available"]];
 q(".br-quick").innerHTML=[["price","Home / planned bid"],["bidCash","Money for auction"],["requestedFunding","Estimated funding request"],["liquidityTarget","Total cash to have ready"]].map(([key,label])=>'<div class="br-metric"><small>'+label+'</small><strong data-br-quick="'+key+'">—</strong></div>').join("");
 q(".br-results").innerHTML=outs.map(([key,label])=>'<div class="br-metric '+(key==="liquidityTarget"?"br-total":"")+'"><small>'+label+'</small><strong data-br-out="'+key+'">—</strong></div>').join("");
 function read(){const x={};for(const [key] of fields)x[key]=q('[data-br-field="'+key+'"]').value;for(const el of host.querySelectorAll("[data-br-check]"))x[el.dataset.brCheck]=el.checked;return x;}
 function update(){q(".br-example-note").textContent=exampleMode?"Fictional example — not an actual property or financing quote.":"";const x=read(),r=calculate(x);const empty=x.price===""||r.price<=0;for(const [key] of outs){const el=q('[data-br-out="'+key+'"]');el.textContent=empty?"—":money(r[key]);}
 for(const el of host.querySelectorAll("[data-br-quick]"))el.textContent=empty?"—":money(r[el.dataset.brQuick]);
 const parts=[["Auction cash",r.bidCash],["Additional closing cash",r.closingCash],["Repair liquidity",r.rehabLiquidity],["Other cash costs",r.holding],["Extra reserve",r.reserve]];
 q(".br-bars").innerHTML=parts.map(([label,v])=>'<div class="br-bar-row"><span>'+label+'</span><span>'+money(v)+'</span><div class="br-track"><div style="width:'+Math.min(100,r.reserveTarget>0?v/r.reserveTarget*100:0)+'%"></div></div></div>').join("");
 q(".br-status").textContent=empty?"Enter the home price or load the example.":r.invalid?"Review inputs: deposit and requested purchase funding exceed the purchase price, or repair funding exceeds repair costs. Funding displayed is capped; verify any deposit reimbursement with the lender.":r.cashOnly?"Cash-only auction: do not rely on financing at closing. Plan for the no-financing cash target and confirm rules.":!r.complete?"Not ready — verify the auction deposit, terms and financing eligibility."+ (r.gap>0?" Estimated additional cash needed: "+money(r.gap)+".":""):r.gap>0?"Not ready — estimated additional cash needed: "+money(r.gap)+".":r.requestedFunding>0&&!r.approved?"Cash target met in this illustration; financing and timing still require approval.":"Estimated cash target met — final human review and official terms still required.";
 
 }
 function fill(x){for(const [key] of fields)q('[data-br-field="'+key+'"]').value=x[key]??"";for(const el of host.querySelectorAll("[data-br-check]"))el.checked=!!x[el.dataset.brCheck];update();}
 host.addEventListener("input",update);host.addEventListener("change",update);q("[data-br-example]").addEventListener("click",()=>{exampleMode=true;fill(example)});q("[data-br-clear]").addEventListener("click",()=>{exampleMode=demo;fill({})});
 q("[data-br-import]")?.addEventListener("click",()=>{exampleMode=false;const get=id=>document.getElementById(id)?.value??"";fill({price:num(get("currentBid"))||num(get("openingBid"))||"",deposit:get("emd"),closing:get("closing"),rehab:get("rehab"),holding:num(get("holding"))+num(get("financingCosts"))+num(get("contingency")),cash:get("buyerCapital")});});
 if(demo)fill(example);else update();
}
function init(){document.querySelectorAll("[data-rol-bid-readiness]").forEach(mount);}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})(window);
