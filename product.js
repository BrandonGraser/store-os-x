function showProduct(i){
 const [name,price]=items[i]

 content.innerHTML=`
 <div class="product">
  <a class="btn" href="#shop">← Continue shopping</a>
  <div class="productPanel">
   ${picture(i,'detail')}
   <div class="info">
    <div class="kind">Product information</div>
    <h2>${name}</h2>
    <div class="price">$${price.toFixed(2)} <small>USD</small></div>
    <p>Product description goes here.</p>
    <div class="buy">
     <div><label for="units">Quantity</label>
      <div class="step"><button aria-label="Decrease quantity" disabled>−</button><output id="units" aria-live="polite">1</output><button aria-label="Increase quantity">+</button></div>
     </div>
     <button class="blue" data-add="${i}">Add to cart</button>
    </div>
    <h3>Product details</h3>
    <dl><dt>Material</dt><dd>—</dd><dt>Dimensions</dt><dd>—</dd><dt>Includes</dt><dd>—</dd><dt>Item number</dt><dd>ILL-${String(i+1).padStart(3,'0')}</dd></dl>
   </div>
  </div>
 </div>`
 const units=content.querySelector('#units')
 const [minus,plus]=content.querySelectorAll('.step button')
 function adjust(delta){
  units.value=Number(units.value)+delta
  minus.disabled=units.value==='1'
 }
 minus.onclick=()=>adjust(-1)
 plus.onclick=()=>adjust(1)
}

const featured=[1,2,3,4]
function showHome(){
 const [name,price]=items[0]
 content.innerHTML=`
 <div class="retail">
  <div class="hero">
   <div class="heroText">
    <b>Featured product</b>
    <h1>${name}</h1>
    <p>$${price.toFixed(2)}</p>
    <div class="buy"><button data-add="0" class="blue">Add to cart</button><a class="btn" href="#item0">View details →</a></div>
   </div>
   <a class="heroArt" href="#item0" aria-label="View ${name}">${picture(0)}</a>
  </div>
  <div class="shelfTitle"><h2>Shop the collection</h2><a class="btn" href="#shop">Shop all 9 →</a></div>
  <div class="grid shelf">${featured.map(i=>`
   <div><a href="#item${i}">${picture(i)}
   <span class="caption">${items[i][0]}<small>$${items[i][1]}</small></span></a>${controls(i)}</div>`).join('')}
  </div>
 </div>`
}


