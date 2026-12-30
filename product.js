const productDetails = [
 ['Photo print','A sunlit creek photographed on a summer afternoon. A soft matte finish keeps the reflections in the water visible under bright light.','Archival matte paper','8 × 10 in','One unframed print'],
 ['Photo zine','A pocket collection of snapshots taken between sunset and the last train home. Each spread pairs a street scene with a portrait.','Saddle-stitched paper','5 × 7 in','One 32-page zine'],
 ['Postcard set','Six different landscape photographs with blank backs for notes. Send them individually or arrange them as a small wall series.','Uncoated cardstock','4 × 6 in each','Six postcards'],
 ['Sticker sheet','A set of peel-off icons inspired by early desktop computers, sized for a laptop lid or notebook cover.','Gloss vinyl','5 × 7 in','One sheet of 12 stickers'],
 ['Mini poster','A full-bleed night photograph printed in rich blue tones. The vertical format fits a narrow wall or the space above a desk.','Satin poster paper','11 × 17 in','One rolled poster'],
 ['Contact sheet','A sequence of 35 mm frames from a single afternoon shoot, complete with film borders and frame numbers.','Lustre photo paper','8 × 10 in','One unframed sheet'],
 ['Notebook','A photo wraparound cover with blank pages for sketches, location notes and ideas for the next shoot.','Recycled paper','A5','One 96-page notebook'],
 ['Photo cards','A small set of square portraits with a white border and space on the reverse for a date or dedication.','Matte cardstock','4 × 4 in each','Eight photo cards'],
 ['Foldout print','A panoramic landscape that opens into a continuous scene. Display it flat or stand it on a shelf using the accordion folds.','Scored art paper','24 × 6 in unfolded','One foldout print']
]
function showProduct(i){
 const [name,price]=items[i]
 const [type,description,material,size,included]=productDetails[i]
 content.innerHTML=`
 <div class="product">
  <a class="btn" href="#shop">← Continue shopping</a>
  <div class="productPanel">
   ${picture(i,'detail')}
   <div class="info">
    <div class="kind">${type} · Sample listing</div>
    <h2>${name}</h2>
    <div class="price">$${price.toFixed(2)} <small>USD</small></div>
    <p>${description}</p>
    <div class="buy">
     <div><label for="units">Quantity</label>
      <div class="step"><button aria-label="Decrease quantity" disabled>−</button><output id="units" aria-live="polite">1</output><button aria-label="Increase quantity">+</button></div>
     </div>
     <button class="blue" data-add="${i}">Add to cart</button>
    </div>
    <h3>Product details</h3>
    <dl><dt>Material</dt><dd>${material}</dd><dt>Dimensions</dt><dd>${size}</dd><dt>Includes</dt><dd>${included}</dd><dt>Item number</dt><dd>ILL-${String(i+1).padStart(3,'0')}</dd></dl>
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

const featured=[0,1,2]
let slide=0
function showHome(){
 const i=featured[slide]
 const [name,price]=items[i]
 const [type,description]=productDetails[i]
 content.innerHTML=`
 <div class="feature">
  <a href="#item${i}" aria-label="View ${name}">${picture(i,'detail')}</a>
  <div class="featureCopy">
   <div class="kind">Featured product</div>
   <div aria-live="polite">
    <h1><a href="#item${i}">${name}</a></h1>
    <div class="price">$${price.toFixed(2)} <small>USD</small></div>
    <p>${type} · ${description}</p>
   </div>
   <a class="more" href="#item${i}">View product details →</a>
   <div class="buy"><button class="blue" data-add="${i}">Add to cart</button><a class="btn" href="#shop">Shop All Products →</a></div>
   <div class="slides"><button aria-label="Previous featured product">←</button>
   <span>${slide+1} / ${featured.length}</span><button aria-label="Next featured product">→</button></div>
  </div>
 </div>`
 content.querySelectorAll('.slides button').forEach((button,n)=>{
  button.onclick=()=>{
   slide=(slide+(n?1:-1)+featured.length)%featured.length
   showHome()
   content.querySelectorAll('.slides button')[n].focus({preventScroll:true})
  }
 })
}
