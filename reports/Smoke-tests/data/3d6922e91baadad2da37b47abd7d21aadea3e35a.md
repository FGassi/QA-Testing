# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: catalogo-de-produtos/AQ-9/visualizar-produtos.spec.ts >> @AQ-TC-47: Acessar a página de produtos
- Location: tests/catalogo-de-produtos/AQ-9/visualizar-produtos.spec.ts:8:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: 'All Products' })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('heading', { name: 'All Products' }) with timeout 5000ms
  - waiting for getByRole('heading', { name: 'All Products' })

```

# Page snapshot

```yaml
- generic [aria-hidden] [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e5]:
      - link [ref=e8] [cursor=pointer]:
        - /url: /
      - list [ref=e12]:
        - listitem [ref=e13]:
          - link [ref=e14] [cursor=pointer]:
            - /url: /
            - generic [ref=e15]: 
            - text: Home
        - listitem [ref=e16]:
          - link [ref=e17] [cursor=pointer]:
            - /url: /products
            - generic [ref=e18]: 
            - text: Products
        - listitem [ref=e19]:
          - link [ref=e20] [cursor=pointer]:
            - /url: /view_cart
            - generic [ref=e21]: 
            - text: Cart
        - listitem [ref=e22]:
          - link [ref=e23] [cursor=pointer]:
            - /url: /login
            - generic [ref=e24]: 
            - text: Signup / Login
        - listitem [ref=e25]:
          - link [ref=e26] [cursor=pointer]:
            - /url: /test_cases
            - generic [ref=e27]: 
            - text: Test Cases
        - listitem [ref=e28]:
          - link [ref=e29] [cursor=pointer]:
            - /url: /api_list
            - generic [ref=e30]: 
            - text: API Testing
        - listitem [ref=e31]:
          - link [ref=e32] [cursor=pointer]:
            - /url: https://www.youtube.com/c/AutomationExercise
            - generic [ref=e33]: 
            - text: Video Tutorials
        - listitem [ref=e34]:
          - link [ref=e35] [cursor=pointer]:
            - /url: /contact_us
            - generic [ref=e36]: 
            - text: Contact us
  - generic [ref=e41]:
    - list [ref=e42]:
      - listitem [ref=e43] [cursor=pointer]
      - listitem [ref=e44] [cursor=pointer]
      - listitem [ref=e45] [cursor=pointer]
    - generic [ref=e46]:
      - generic [ref=e47]:
        - heading [level=1] [ref=e48]: AutomationExercise
        - heading [level=2] [ref=e49]: Full-Fledged practice website for Automation Engineers
        - paragraph [ref=e50]:
          - text: All QA engineers can use this website for automation practice and API testing either they are at beginner or advance level. This is for everybody to help them brush up their automation skills.
          - link [ref=e51] [cursor=pointer]: Automation practice website
        - link [ref=e55] [cursor=pointer]:
          - /url: /test_cases
          - button [ref=e56]: Test Cases
        - link [ref=e57] [cursor=pointer]:
          - /url: /api_list
          - button [ref=e58]: APIs list for practice
      - generic [ref=e62]:
        - heading [level=1] [ref=e63]: AutomationExercise
        - heading [level=2] [ref=e64]: Full-Fledged practice website for Automation Engineers
        - paragraph [ref=e65]: All QA engineers can use this website for automation practice and API testing either they are at beginner or advance level. This is for everybody to help them brush up their automation skills.
        - link [ref=e66] [cursor=pointer]:
          - /url: /test_cases
          - button [ref=e67]: Test Cases
        - link [ref=e68] [cursor=pointer]:
          - /url: /api_list
          - button [ref=e69]: APIs list for practice
    - link [ref=e72] [cursor=pointer]:
      - /url: "#slider-carousel"
      - generic [ref=e73]: 
    - link [ref=e74] [cursor=pointer]:
      - /url: "#slider-carousel"
      - generic [ref=e75]: 
  - generic [ref=e76]:
    - generic [ref=e78]:
      - generic [ref=e80]:
        - heading [level=2] [ref=e81]: Category
        - generic [ref=e82]:
          - heading [level=4] [ref=e85]:
            - link [ref=e86] [cursor=pointer]:
              - /url: "#Women"
              - generic [ref=e87]: 
              - text: Women
          - heading [level=4] [ref=e91]:
            - link [ref=e92] [cursor=pointer]:
              - /url: "#Men"
              - generic [ref=e93]: 
              - text: Men
          - generic [ref=e96]:
            - insertion [ref=e98]:
              - generic [ref=e101]:
                - heading [level=2] [ref=e103]: Discover more
                - link [ref=e104] [cursor=pointer]:
                  - generic [ref=e105]: Automation training platform
                - link [ref=e109] [cursor=pointer]:
                  - generic [ref=e110]: Automation skills development
                - link [ref=e114] [cursor=pointer]:
                  - generic [ref=e115]: Test automation tools
                - link [ref=e119] [cursor=pointer]:
                  - generic [ref=e120]: Test automation services
                - link [ref=e124] [cursor=pointer]:
                  - generic [ref=e125]: Automation strategy consulting
                - link [ref=e129] [cursor=pointer]:
                  - generic [ref=e130]: Software testing courses
                - link [ref=e134] [cursor=pointer]:
                  - generic [ref=e135]: Source Robotics
                - link [ref=e139] [cursor=pointer]:
                  - generic [ref=e140]: QA engineer resources
            - heading [level=4] [ref=e144]:
              - link [ref=e145] [cursor=pointer]:
                - /url: "#Kids"
                - generic [ref=e146]: 
                - text: Kids
        - generic [ref=e148]:
          - heading [level=2] [ref=e149]: Brands
          - list [ref=e151]:
            - listitem [ref=e152]:
              - link [ref=e153] [cursor=pointer]:
                - /url: /brand_products/Polo
                - generic [ref=e154]: (6)
                - text: Polo
            - listitem [ref=e155]:
              - link [ref=e156] [cursor=pointer]:
                - /url: /brand_products/H&M
                - generic [ref=e157]: (5)
                - text: H&M
            - listitem [ref=e158]:
              - link [ref=e159] [cursor=pointer]:
                - /url: /brand_products/Madame
                - generic [ref=e160]: (5)
                - text: Madame
            - listitem [ref=e161]:
              - link [ref=e162] [cursor=pointer]:
                - /url: /brand_products/Mast & Harbour
                - generic [ref=e163]: (3)
                - text: Mast & Harbour
            - listitem [ref=e164]:
              - link [ref=e165] [cursor=pointer]:
                - /url: /brand_products/Babyhug
                - generic [ref=e166]: (4)
                - text: Babyhug
            - listitem [ref=e167]:
              - link [ref=e168] [cursor=pointer]:
                - /url: /brand_products/Allen Solly Junior
                - generic [ref=e169]: (3)
                - text: Allen Solly Junior
            - listitem [ref=e170]:
              - link [ref=e171] [cursor=pointer]:
                - /url: /brand_products/Kookie Kids
                - generic [ref=e172]: (3)
                - text: Kookie Kids
            - listitem [ref=e173]:
              - link [ref=e174] [cursor=pointer]:
                - /url: /brand_products/Biba
                - generic [ref=e175]: (5)
                - text: Biba
      - generic [ref=e176]:
        - generic [ref=e177]:
          - heading [level=2] [ref=e178]: Features Items
          - generic [ref=e180]:
            - generic [ref=e181]:
              - generic [ref=e182]:
                - heading [level=2] [ref=e184]: Rs. 500
                - paragraph [ref=e185]: Blue Top
                - generic [ref=e186] [cursor=pointer]:
                  - generic [ref=e187]: 
                  - text: Add to cart
              - generic [ref=e188]:
                - heading [level=2] [ref=e189]: Rs. 500
                - paragraph [ref=e190]: Blue Top
                - generic [ref=e191] [cursor=pointer]:
                  - generic [ref=e192]: 
                  - text: Add to cart
            - list [ref=e194]:
              - listitem [ref=e195]:
                - link [ref=e196] [cursor=pointer]:
                  - /url: /product_details/1
                  - generic [ref=e197]: 
                  - text: View Product
          - generic [ref=e199]:
            - generic [ref=e200]:
              - generic [ref=e201]:
                - heading [level=2] [ref=e203]: Rs. 400
                - paragraph [ref=e204]:
                  - text: Men
                  - link [ref=e205] [cursor=pointer]:
                    - /url: "#"
                    - text: Tshirt
                  - link [ref=e208] [cursor=pointer]: Shop T-Shirts
                - generic [ref=e212] [cursor=pointer]:
                  - generic [ref=e213]: 
                  - text: Add to cart
              - generic [ref=e214]:
                - heading [level=2] [ref=e215]: Rs. 400
                - paragraph [ref=e216]: Men Tshirt
                - generic [ref=e217] [cursor=pointer]:
                  - generic [ref=e218]: 
                  - text: Add to cart
            - list [ref=e220]:
              - listitem [ref=e221]:
                - link [ref=e222] [cursor=pointer]:
                  - /url: /product_details/2
                  - generic [ref=e223]: 
                  - text: View Product
          - generic [ref=e225]:
            - generic [ref=e226]:
              - generic [ref=e227]:
                - heading [level=2] [ref=e229]: Rs. 1000
                - paragraph [ref=e230]:
                  - text: Sleeveless
                  - link [ref=e231] [cursor=pointer]:
                    - /url: "#"
                    - text: Dress
                - generic [ref=e234] [cursor=pointer]:
                  - generic [ref=e235]: 
                  - text: Add to cart
              - generic [ref=e236]:
                - heading [level=2] [ref=e237]: Rs. 1000
                - paragraph [ref=e238]: Sleeveless Dress
                - generic [ref=e239] [cursor=pointer]:
                  - generic [ref=e240]: 
                  - text: Add to cart
            - list [ref=e242]:
              - listitem [ref=e243]:
                - link [ref=e244] [cursor=pointer]:
                  - /url: /product_details/3
                  - generic [ref=e245]: 
                  - text: View Product
          - generic [ref=e247]:
            - generic [ref=e248]:
              - generic [ref=e249]:
                - heading [level=2] [ref=e251]: Rs. 1500
                - paragraph [ref=e252]:
                  - text: Stylish Dress
                  - link [ref=e253] [cursor=pointer]: Discover Dresses
                - generic [ref=e257] [cursor=pointer]:
                  - generic [ref=e258]: 
                  - text: Add to cart
              - generic [ref=e259]:
                - heading [level=2] [ref=e260]: Rs. 1500
                - paragraph [ref=e261]: Stylish Dress
                - generic [ref=e262] [cursor=pointer]:
                  - generic [ref=e263]: 
                  - text: Add to cart
            - list [ref=e265]:
              - listitem [ref=e266]:
                - link [ref=e267] [cursor=pointer]:
                  - /url: /product_details/4
                  - generic [ref=e268]: 
                  - text: View Product
          - generic [ref=e270]:
            - generic [ref=e271]:
              - generic [ref=e272]:
                - heading [level=2] [ref=e274]: Rs. 600
                - paragraph [ref=e275]: Winter Top
                - generic [ref=e276] [cursor=pointer]:
                  - generic [ref=e277]: 
                  - text: Add to cart
              - generic [ref=e278]:
                - heading [level=2] [ref=e279]: Rs. 600
                - paragraph [ref=e280]: Winter Top
                - generic [ref=e281] [cursor=pointer]:
                  - generic [ref=e282]: 
                  - text: Add to cart
            - list [ref=e284]:
              - listitem [ref=e285]:
                - link [ref=e286] [cursor=pointer]:
                  - /url: /product_details/5
                  - generic [ref=e287]: 
                  - text: View Product
          - generic [ref=e289]:
            - generic [ref=e290]:
              - generic [ref=e291]:
                - heading [level=2] [ref=e293]: Rs. 400
                - paragraph [ref=e294]: Summer White Top
                - generic [ref=e295] [cursor=pointer]:
                  - generic [ref=e296]: 
                  - text: Add to cart
              - generic [ref=e297]:
                - heading [level=2] [ref=e298]: Rs. 400
                - paragraph [ref=e299]: Summer White Top
                - generic [ref=e300] [cursor=pointer]:
                  - generic [ref=e301]: 
                  - text: Add to cart
            - list [ref=e303]:
              - listitem [ref=e304]:
                - link [ref=e305] [cursor=pointer]:
                  - /url: /product_details/6
                  - generic [ref=e306]: 
                  - text: View Product
          - generic [ref=e308]:
            - generic [ref=e309]:
              - generic [ref=e310]:
                - heading [level=2] [ref=e312]: Rs. 1000
                - paragraph [ref=e313]: Madame Top For Women
                - generic [ref=e314] [cursor=pointer]:
                  - generic [ref=e315]: 
                  - text: Add to cart
              - generic [ref=e316]:
                - heading [level=2] [ref=e317]: Rs. 1000
                - paragraph [ref=e318]: Madame Top For Women
                - generic [ref=e319] [cursor=pointer]:
                  - generic [ref=e320]: 
                  - text: Add to cart
            - list [ref=e322]:
              - listitem [ref=e323]:
                - link [ref=e324] [cursor=pointer]:
                  - /url: /product_details/7
                  - generic [ref=e325]: 
                  - text: View Product
          - generic [ref=e327]:
            - generic [ref=e328]:
              - generic [ref=e329]:
                - heading [level=2] [ref=e331]: Rs. 700
                - paragraph [ref=e332]: Fancy Green Top
                - generic [ref=e333] [cursor=pointer]:
                  - generic [ref=e334]: 
                  - text: Add to cart
              - generic [ref=e335]:
                - heading [level=2] [ref=e336]: Rs. 700
                - paragraph [ref=e337]: Fancy Green Top
                - generic [ref=e338] [cursor=pointer]:
                  - generic [ref=e339]: 
                  - text: Add to cart
            - list [ref=e341]:
              - listitem [ref=e342]:
                - link [ref=e343] [cursor=pointer]:
                  - /url: /product_details/8
                  - generic [ref=e344]: 
                  - text: View Product
          - generic [ref=e346]:
            - generic [ref=e347]:
              - generic [ref=e348]:
                - heading [level=2] [ref=e350]: Rs. 499
                - paragraph [ref=e351]: Sleeves Printed Top - White
                - generic [ref=e352] [cursor=pointer]:
                  - generic [ref=e353]: 
                  - text: Add to cart
              - generic [ref=e354]:
                - heading [level=2] [ref=e355]: Rs. 499
                - paragraph [ref=e356]: Sleeves Printed Top - White
                - generic [ref=e357] [cursor=pointer]:
                  - generic [ref=e358]: 
                  - text: Add to cart
            - list [ref=e360]:
              - listitem [ref=e361]:
                - link [ref=e362] [cursor=pointer]:
                  - /url: /product_details/11
                  - generic [ref=e363]: 
                  - text: View Product
          - generic [ref=e365]:
            - generic [ref=e366]:
              - generic [ref=e367]:
                - heading [level=2] [ref=e369]: Rs. 359
                - paragraph [ref=e370]: Half Sleeves Top Schiffli Detailing - Pink
                - generic [ref=e371] [cursor=pointer]:
                  - generic [ref=e372]: 
                  - text: Add to cart
              - generic [ref=e373]:
                - heading [level=2] [ref=e374]: Rs. 359
                - paragraph [ref=e375]: Half Sleeves Top Schiffli Detailing - Pink
                - generic [ref=e376] [cursor=pointer]:
                  - generic [ref=e377]: 
                  - text: Add to cart
            - list [ref=e379]:
              - listitem [ref=e380]:
                - link [ref=e381] [cursor=pointer]:
                  - /url: /product_details/12
                  - generic [ref=e382]: 
                  - text: View Product
          - generic [ref=e384]:
            - generic [ref=e385]:
              - generic [ref=e386]:
                - heading [level=2] [ref=e388]: Rs. 278
                - paragraph [ref=e389]: Frozen Tops For Kids
                - generic [ref=e390] [cursor=pointer]:
                  - generic [ref=e391]: 
                  - text: Add to cart
              - generic [ref=e392]:
                - heading [level=2] [ref=e393]: Rs. 278
                - paragraph [ref=e394]: Frozen Tops For Kids
                - generic [ref=e395] [cursor=pointer]:
                  - generic [ref=e396]: 
                  - text: Add to cart
            - list [ref=e398]:
              - listitem [ref=e399]:
                - link [ref=e400] [cursor=pointer]:
                  - /url: /product_details/13
                  - generic [ref=e401]: 
                  - text: View Product
          - generic [ref=e403]:
            - generic [ref=e404]:
              - generic [ref=e405]:
                - heading [level=2] [ref=e407]: Rs. 679
                - paragraph [ref=e408]: Full Sleeves Top Cherry - Pink
                - generic [ref=e409] [cursor=pointer]:
                  - generic [ref=e410]: 
                  - text: Add to cart
              - generic [ref=e411]:
                - heading [level=2] [ref=e412]: Rs. 679
                - paragraph [ref=e413]: Full Sleeves Top Cherry - Pink
                - generic [ref=e414] [cursor=pointer]:
                  - generic [ref=e415]: 
                  - text: Add to cart
            - list [ref=e417]:
              - listitem [ref=e418]:
                - link [ref=e419] [cursor=pointer]:
                  - /url: /product_details/14
                  - generic [ref=e420]: 
                  - text: View Product
          - generic [ref=e422]:
            - generic [ref=e423]:
              - generic [ref=e424]:
                - heading [level=2] [ref=e426]: Rs. 315
                - paragraph [ref=e427]: Printed Off Shoulder Top - White
                - generic [ref=e428] [cursor=pointer]:
                  - generic [ref=e429]: 
                  - text: Add to cart
              - generic [ref=e430]:
                - heading [level=2] [ref=e431]: Rs. 315
                - paragraph [ref=e432]: Printed Off Shoulder Top - White
                - generic [ref=e433] [cursor=pointer]:
                  - generic [ref=e434]: 
                  - text: Add to cart
            - list [ref=e436]:
              - listitem [ref=e437]:
                - link [ref=e438] [cursor=pointer]:
                  - /url: /product_details/15
                  - generic [ref=e439]: 
                  - text: View Product
          - generic [ref=e441]:
            - generic [ref=e442]:
              - generic [ref=e443]:
                - heading [level=2] [ref=e445]: Rs. 478
                - paragraph [ref=e446]: Sleeves Top and Short - Blue & Pink
                - generic [ref=e447] [cursor=pointer]:
                  - generic [ref=e448]: 
                  - text: Add to cart
              - generic [ref=e449]:
                - heading [level=2] [ref=e450]: Rs. 478
                - paragraph [ref=e451]: Sleeves Top and Short - Blue & Pink
                - generic [ref=e452] [cursor=pointer]:
                  - generic [ref=e453]: 
                  - text: Add to cart
            - list [ref=e455]:
              - listitem [ref=e456]:
                - link [ref=e457] [cursor=pointer]:
                  - /url: /product_details/16
                  - generic [ref=e458]: 
                  - text: View Product
          - generic [ref=e460]:
            - generic [ref=e461]:
              - generic [ref=e462]:
                - heading [level=2] [ref=e464]: Rs. 1200
                - paragraph [ref=e465]: Little Girls Mr. Panda Shirt
                - generic [ref=e466] [cursor=pointer]:
                  - generic [ref=e467]: 
                  - text: Add to cart
              - generic [ref=e468]:
                - heading [level=2] [ref=e469]: Rs. 1200
                - paragraph [ref=e470]: Little Girls Mr. Panda Shirt
                - generic [ref=e471] [cursor=pointer]:
                  - generic [ref=e472]: 
                  - text: Add to cart
            - list [ref=e474]:
              - listitem [ref=e475]:
                - link [ref=e476] [cursor=pointer]:
                  - /url: /product_details/18
                  - generic [ref=e477]: 
                  - text: View Product
          - generic [ref=e479]:
            - generic [ref=e480]:
              - generic [ref=e481]:
                - heading [level=2] [ref=e483]: Rs. 1050
                - paragraph [ref=e484]: Sleeveless Unicorn Patch Gown - Pink
                - generic [ref=e485] [cursor=pointer]:
                  - generic [ref=e486]: 
                  - text: Add to cart
              - generic [ref=e487]:
                - heading [level=2] [ref=e488]: Rs. 1050
                - paragraph [ref=e489]: Sleeveless Unicorn Patch Gown - Pink
                - generic [ref=e490] [cursor=pointer]:
                  - generic [ref=e491]: 
                  - text: Add to cart
            - list [ref=e493]:
              - listitem [ref=e494]:
                - link [ref=e495] [cursor=pointer]:
                  - /url: /product_details/19
                  - generic [ref=e496]: 
                  - text: View Product
          - generic [ref=e498]:
            - generic [ref=e499]:
              - generic [ref=e500]:
                - heading [level=2] [ref=e502]: Rs. 1190
                - paragraph [ref=e503]: Cotton Mull Embroidered Dress
                - generic [ref=e504] [cursor=pointer]:
                  - generic [ref=e505]: 
                  - text: Add to cart
              - generic [ref=e506]:
                - heading [level=2] [ref=e507]: Rs. 1190
                - paragraph [ref=e508]: Cotton Mull Embroidered Dress
                - generic [ref=e509] [cursor=pointer]:
                  - generic [ref=e510]: 
                  - text: Add to cart
            - list [ref=e512]:
              - listitem [ref=e513]:
                - link [ref=e514] [cursor=pointer]:
                  - /url: /product_details/20
                  - generic [ref=e515]: 
                  - text: View Product
          - generic [ref=e517]:
            - generic [ref=e518]:
              - generic [ref=e519]:
                - heading [level=2] [ref=e521]: Rs. 1530
                - paragraph [ref=e522]: Blue Cotton Indie Mickey Dress
                - generic [ref=e523] [cursor=pointer]:
                  - generic [ref=e524]: 
                  - text: Add to cart
              - generic [ref=e525]:
                - heading [level=2] [ref=e526]: Rs. 1530
                - paragraph [ref=e527]: Blue Cotton Indie Mickey Dress
                - generic [ref=e528] [cursor=pointer]:
                  - generic [ref=e529]: 
                  - text: Add to cart
            - list [ref=e531]:
              - listitem [ref=e532]:
                - link [ref=e533] [cursor=pointer]:
                  - /url: /product_details/21
                  - generic [ref=e534]: 
                  - text: View Product
          - generic [ref=e536]:
            - generic [ref=e537]:
              - generic [ref=e538]:
                - heading [level=2] [ref=e540]: Rs. 1600
                - paragraph [ref=e541]: Long Maxi Tulle Fancy Dress Up Outfits -Pink
                - generic [ref=e542] [cursor=pointer]:
                  - generic [ref=e543]: 
                  - text: Add to cart
              - generic [ref=e544]:
                - heading [level=2] [ref=e545]: Rs. 1600
                - paragraph [ref=e546]: Long Maxi Tulle Fancy Dress Up Outfits -Pink
                - generic [ref=e547] [cursor=pointer]:
                  - generic [ref=e548]: 
                  - text: Add to cart
            - list [ref=e550]:
              - listitem [ref=e551]:
                - link [ref=e552] [cursor=pointer]:
                  - /url: /product_details/22
                  - generic [ref=e553]: 
                  - text: View Product
          - generic [ref=e555]:
            - generic [ref=e556]:
              - generic [ref=e557]:
                - heading [level=2] [ref=e559]: Rs. 1100
                - paragraph [ref=e560]: Sleeveless Unicorn Print Fit & Flare Net Dress - Multi
                - generic [ref=e561] [cursor=pointer]:
                  - generic [ref=e562]: 
                  - text: Add to cart
              - generic [ref=e563]:
                - heading [level=2] [ref=e564]: Rs. 1100
                - paragraph [ref=e565]: Sleeveless Unicorn Print Fit & Flare Net Dress - Multi
                - generic [ref=e566] [cursor=pointer]:
                  - generic [ref=e567]: 
                  - text: Add to cart
            - list [ref=e569]:
              - listitem [ref=e570]:
                - link [ref=e571] [cursor=pointer]:
                  - /url: /product_details/23
                  - generic [ref=e572]: 
                  - text: View Product
          - generic [ref=e574]:
            - generic [ref=e575]:
              - generic [ref=e576]:
                - heading [level=2] [ref=e578]: Rs. 849
                - paragraph [ref=e579]: Colour Blocked Shirt – Sky Blue
                - generic [ref=e580] [cursor=pointer]:
                  - generic [ref=e581]: 
                  - text: Add to cart
              - generic [ref=e582]:
                - heading [level=2] [ref=e583]: Rs. 849
                - paragraph [ref=e584]: Colour Blocked Shirt – Sky Blue
                - generic [ref=e585] [cursor=pointer]:
                  - generic [ref=e586]: 
                  - text: Add to cart
            - list [ref=e588]:
              - listitem [ref=e589]:
                - link [ref=e590] [cursor=pointer]:
                  - /url: /product_details/24
                  - generic [ref=e591]: 
                  - text: View Product
          - generic [ref=e593]:
            - generic [ref=e594]:
              - generic [ref=e595]:
                - heading [level=2] [ref=e597]: Rs. 1299
                - paragraph [ref=e598]:
                  - text: Pure Cotton V-Neck
                  - link [ref=e599] [cursor=pointer]:
                    - /url: "#"
                    - text: T-Shirt
                - generic [ref=e602] [cursor=pointer]:
                  - generic [ref=e603]: 
                  - text: Add to cart
              - generic [ref=e604]:
                - heading [level=2] [ref=e605]: Rs. 1299
                - paragraph [ref=e606]: Pure Cotton V-Neck T-Shirt
                - generic [ref=e607] [cursor=pointer]:
                  - generic [ref=e608]: 
                  - text: Add to cart
            - list [ref=e610]:
              - listitem [ref=e611]:
                - link [ref=e612] [cursor=pointer]:
                  - /url: /product_details/28
                  - generic [ref=e613]: 
                  - text: View Product
          - generic [ref=e615]:
            - generic [ref=e616]:
              - generic [ref=e617]:
                - heading [level=2] [ref=e619]: Rs. 1000
                - paragraph [ref=e620]: Green Side Placket Detail T-Shirt
                - generic [ref=e621] [cursor=pointer]:
                  - generic [ref=e622]: 
                  - text: Add to cart
              - generic [ref=e623]:
                - heading [level=2] [ref=e624]: Rs. 1000
                - paragraph [ref=e625]: Green Side Placket Detail T-Shirt
                - generic [ref=e626] [cursor=pointer]:
                  - generic [ref=e627]: 
                  - text: Add to cart
            - list [ref=e629]:
              - listitem [ref=e630]:
                - link [ref=e631] [cursor=pointer]:
                  - /url: /product_details/29
                  - generic [ref=e632]: 
                  - text: View Product
          - generic [ref=e634]:
            - generic [ref=e635]:
              - generic [ref=e636]:
                - heading [level=2] [ref=e638]: Rs. 1500
                - paragraph [ref=e639]: Premium Polo T-Shirts
                - generic [ref=e640] [cursor=pointer]:
                  - generic [ref=e641]: 
                  - text: Add to cart
              - generic [ref=e642]:
                - heading [level=2] [ref=e643]: Rs. 1500
                - paragraph [ref=e644]: Premium Polo T-Shirts
                - generic [ref=e645] [cursor=pointer]:
                  - generic [ref=e646]: 
                  - text: Add to cart
            - list [ref=e648]:
              - listitem [ref=e649]:
                - link [ref=e650] [cursor=pointer]:
                  - /url: /product_details/30
                  - generic [ref=e651]: 
                  - text: View Product
          - generic [ref=e653]:
            - generic [ref=e654]:
              - generic [ref=e655]:
                - heading [level=2] [ref=e657]: Rs. 850
                - paragraph [ref=e658]: Pure Cotton Neon Green Tshirt
                - generic [ref=e659] [cursor=pointer]:
                  - generic [ref=e660]: 
                  - text: Add to cart
              - generic [ref=e661]:
                - heading [level=2] [ref=e662]: Rs. 850
                - paragraph [ref=e663]: Pure Cotton Neon Green Tshirt
                - generic [ref=e664] [cursor=pointer]:
                  - generic [ref=e665]: 
                  - text: Add to cart
            - list [ref=e667]:
              - listitem [ref=e668]:
                - link [ref=e669] [cursor=pointer]:
                  - /url: /product_details/31
                  - generic [ref=e670]: 
                  - text: View Product
          - generic [ref=e672]:
            - generic [ref=e673]:
              - generic [ref=e674]:
                - heading [level=2] [ref=e676]: Rs. 799
                - paragraph [ref=e677]: Soft Stretch Jeans
                - generic [ref=e678] [cursor=pointer]:
                  - generic [ref=e679]: 
                  - text: Add to cart
              - generic [ref=e680]:
                - heading [level=2] [ref=e681]: Rs. 799
                - paragraph [ref=e682]: Soft Stretch Jeans
                - generic [ref=e683] [cursor=pointer]:
                  - generic [ref=e684]: 
                  - text: Add to cart
            - list [ref=e686]:
              - listitem [ref=e687]:
                - link [ref=e688] [cursor=pointer]:
                  - /url: /product_details/33
                  - generic [ref=e689]: 
                  - text: View Product
          - generic [ref=e691]:
            - generic [ref=e692]:
              - generic [ref=e693]:
                - heading [level=2] [ref=e695]: Rs. 1200
                - paragraph [ref=e696]: Regular Fit Straight Jeans
                - generic [ref=e697] [cursor=pointer]:
                  - generic [ref=e698]: 
                  - text: Add to cart
              - generic [ref=e699]:
                - heading [level=2] [ref=e700]: Rs. 1200
                - paragraph [ref=e701]: Regular Fit Straight Jeans
                - generic [ref=e702] [cursor=pointer]:
                  - generic [ref=e703]: 
                  - text: Add to cart
            - list [ref=e705]:
              - listitem [ref=e706]:
                - link [ref=e707] [cursor=pointer]:
                  - /url: /product_details/35
                  - generic [ref=e708]: 
                  - text: View Product
          - generic [ref=e710]:
            - generic [ref=e711]:
              - generic [ref=e712]:
                - heading [level=2] [ref=e714]: Rs. 1400
                - paragraph [ref=e715]: Grunt Blue Slim Fit Jeans
                - generic [ref=e716] [cursor=pointer]:
                  - generic [ref=e717]: 
                  - text: Add to cart
              - generic [ref=e718]:
                - heading [level=2] [ref=e719]: Rs. 1400
                - paragraph [ref=e720]: Grunt Blue Slim Fit Jeans
                - generic [ref=e721] [cursor=pointer]:
                  - generic [ref=e722]: 
                  - text: Add to cart
            - list [ref=e724]:
              - listitem [ref=e725]:
                - link [ref=e726] [cursor=pointer]:
                  - /url: /product_details/37
                  - generic [ref=e727]: 
                  - text: View Product
          - generic [ref=e729]:
            - generic [ref=e730]:
              - generic [ref=e731]:
                - heading [level=2] [ref=e733]: Rs. 2300
                - paragraph [ref=e734]: Rose Pink Embroidered Maxi Dress
                - generic [ref=e735] [cursor=pointer]:
                  - generic [ref=e736]: 
                  - text: Add to cart
              - generic [ref=e737]:
                - heading [level=2] [ref=e738]: Rs. 2300
                - paragraph [ref=e739]: Rose Pink Embroidered Maxi Dress
                - generic [ref=e740] [cursor=pointer]:
                  - generic [ref=e741]: 
                  - text: Add to cart
            - list [ref=e743]:
              - listitem [ref=e744]:
                - link [ref=e745] [cursor=pointer]:
                  - /url: /product_details/38
                  - generic [ref=e746]: 
                  - text: View Product
          - generic [ref=e748]:
            - generic [ref=e749]:
              - generic [ref=e750]:
                - heading [level=2] [ref=e752]: Rs. 3000
                - paragraph [ref=e753]: Cotton Silk Hand Block Print Saree
                - generic [ref=e754] [cursor=pointer]:
                  - generic [ref=e755]: 
                  - text: Add to cart
              - generic [ref=e756]:
                - heading [level=2] [ref=e757]: Rs. 3000
                - paragraph [ref=e758]: Cotton Silk Hand Block Print Saree
                - generic [ref=e759] [cursor=pointer]:
                  - generic [ref=e760]: 
                  - text: Add to cart
            - list [ref=e762]:
              - listitem [ref=e763]:
                - link [ref=e764] [cursor=pointer]:
                  - /url: /product_details/39
                  - generic [ref=e765]: 
                  - text: View Product
          - generic [ref=e767]:
            - generic [ref=e768]:
              - generic [ref=e769]:
                - heading [level=2] [ref=e771]: Rs. 3500
                - paragraph [ref=e772]: Rust Red Linen Saree
                - generic [ref=e773] [cursor=pointer]:
                  - generic [ref=e774]: 
                  - text: Add to cart
              - generic [ref=e775]:
                - heading [level=2] [ref=e776]: Rs. 3500
                - paragraph [ref=e777]: Rust Red Linen Saree
                - generic [ref=e778] [cursor=pointer]:
                  - generic [ref=e779]: 
                  - text: Add to cart
            - list [ref=e781]:
              - listitem [ref=e782]:
                - link [ref=e783] [cursor=pointer]:
                  - /url: /product_details/40
                  - generic [ref=e784]: 
                  - text: View Product
          - generic [ref=e786]:
            - generic [ref=e787]:
              - generic [ref=e788]:
                - heading [level=2] [ref=e790]: Rs. 5000
                - paragraph [ref=e791]: Beautiful Peacock Blue Cotton Linen Saree
                - generic [ref=e792] [cursor=pointer]:
                  - generic [ref=e793]: 
                  - text: Add to cart
              - generic [ref=e794]:
                - heading [level=2] [ref=e795]: Rs. 5000
                - paragraph [ref=e796]: Beautiful Peacock Blue Cotton Linen Saree
                - generic [ref=e797] [cursor=pointer]:
                  - generic [ref=e798]: 
                  - text: Add to cart
            - list [ref=e800]:
              - listitem [ref=e801]:
                - link [ref=e802] [cursor=pointer]:
                  - /url: /product_details/41
                  - generic [ref=e803]: 
                  - text: View Product
          - generic [ref=e805]:
            - generic [ref=e806]:
              - generic [ref=e807]:
                - heading [level=2] [ref=e809]: Rs. 1400
                - paragraph [ref=e810]: Lace Top For Women
                - generic [ref=e811] [cursor=pointer]:
                  - generic [ref=e812]: 
                  - text: Add to cart
              - generic [ref=e813]:
                - heading [level=2] [ref=e814]: Rs. 1400
                - paragraph [ref=e815]: Lace Top For Women
                - generic [ref=e816] [cursor=pointer]:
                  - generic [ref=e817]: 
                  - text: Add to cart
            - list [ref=e819]:
              - listitem [ref=e820]:
                - link [ref=e821] [cursor=pointer]:
                  - /url: /product_details/42
                  - generic [ref=e822]: 
                  - text: View Product
          - generic [ref=e824]:
            - generic [ref=e825]:
              - generic [ref=e826]:
                - heading [level=2] [ref=e828]: Rs. 1389
                - paragraph [ref=e829]: GRAPHIC DESIGN MEN T SHIRT - BLUE
                - generic [ref=e830] [cursor=pointer]:
                  - generic [ref=e831]: 
                  - text: Add to cart
              - generic [ref=e832]:
                - heading [level=2] [ref=e833]: Rs. 1389
                - paragraph [ref=e834]: GRAPHIC DESIGN MEN T SHIRT - BLUE
                - generic [ref=e835] [cursor=pointer]:
                  - generic [ref=e836]: 
                  - text: Add to cart
            - list [ref=e838]:
              - listitem [ref=e839]:
                - link [ref=e840] [cursor=pointer]:
                  - /url: /product_details/43
                  - generic [ref=e841]: 
                  - text: View Product
        - generic [ref=e842]:
          - heading [level=2] [ref=e843]: recommended items
          - generic [ref=e844]:
            - generic [ref=e845]:
              - generic [ref=e846]:
                - generic [ref=e850]:
                  - heading [level=2] [ref=e852]: Rs. 500
                  - paragraph [ref=e853]: Blue Top
                  - generic [ref=e854] [cursor=pointer]:
                    - generic [ref=e855]: 
                    - text: Add to cart
                - generic [ref=e859]:
                  - heading [level=2] [ref=e861]: Rs. 400
                  - paragraph [ref=e862]: Men Tshirt
                  - generic [ref=e863] [cursor=pointer]:
                    - generic [ref=e864]: 
                    - text: Add to cart
                - generic [ref=e868]:
                  - heading [level=2] [ref=e870]: Rs. 1000
                  - paragraph [ref=e871]: Rs. 1000
                  - generic [ref=e872] [cursor=pointer]:
                    - generic [ref=e873]: 
                    - text: Add to cart
              - generic [ref=e877]:
                - heading [level=2] [ref=e879]: Rs. 1500
                - paragraph [ref=e880]: Stylish Dress
                - generic [ref=e881] [cursor=pointer]:
                  - generic [ref=e882]: 
                  - text: Add to cart
              - generic [ref=e886]:
                - heading [level=2] [ref=e888]: Rs. 600
                - paragraph [ref=e889]: Winter Top
                - generic [ref=e890] [cursor=pointer]:
                  - generic [ref=e891]: 
                  - text: Add to cart
              - generic [ref=e895]:
                - heading [level=2] [ref=e897]: Rs. 400
                - paragraph [ref=e898]: Summer White Top
                - generic [ref=e899] [cursor=pointer]:
                  - generic [ref=e900]: 
                  - text: Add to cart
            - link [ref=e901] [cursor=pointer]:
              - /url: "#recommended-item-carousel"
              - generic [ref=e902]: 
            - link [ref=e903] [cursor=pointer]:
              - /url: "#recommended-item-carousel"
              - generic [ref=e904]: 
    - insertion [ref=e906]
  - contentinfo [ref=e908]:
    - generic [ref=e913]:
      - heading [level=2] [ref=e914]: Subscription
      - generic [ref=e915]:
        - textbox [ref=e916]:
          - /placeholder: Your email address
        - button [ref=e917] [cursor=pointer]:
          - generic [ref=e918]: 
        - paragraph [ref=e919]: Get the most recent updates from our site and be updated your self...
    - generic [ref=e920]:
      - paragraph [ref=e923]: Copyright © 2021 All rights reserved
      - insertion [ref=e925]
  - text: 
```

# Test source

```ts
  1   | import { test, expect } from '../../../fixtures/test-fixture';
  2   | import { HomePage } from '../../../pages/home-tela.page'; 
  3   | import { TelaProdutos } from '../../../pages/produtos-tela.page';
  4   | 
  5   | let homePage:HomePage;
  6   | let produtosPage: TelaProdutos;
  7   | 
  8   | test('@AQ-TC-47: Acessar a página de produtos', {
  9   |         tag: ['@smoke','@regression'],
  10  |     }, async ({ page }) => {
  11  |         produtosPage = new TelaProdutos(page);
  12  |         homePage = new HomePage(page);
  13  | 
  14  |        await test.step('Given que o visitante esteja na página inicial', async () => {
  15  |         await homePage.acessarPagina();
  16  |        });
  17  | 
  18  |        await test.step('When acessar a página de produtos', async () => {
  19  |             await homePage.menu.acessarTelaProdutos();
  20  |         });
  21  | 
  22  |         await test.step('Then o sistema deve apresentar a página de produtos', async () => {
> 23  |             await expect(produtosPage.titulo).toBeVisible();
      |                                               ^ Error: expect(locator).toBeVisible() failed
  24  |         });
  25  | 
  26  |     });
  27  | 
  28  | 
  29  | test.describe('Quando usuário está presente na página de produtos', {tag: ['@ui']} ,() => {
  30  |     
  31  |     test.beforeEach(async ({ page }) => {
  32  |         homePage = new HomePage(page);
  33  |         produtosPage = new TelaProdutos(page);
  34  | 
  35  |         await test.step('Given que o visitante esteja na página de produtos', async () => {
  36  |             await produtosPage.acessarPagina();
  37  |         });
  38  |     });
  39  | 
  40  |     test('@AQ-TC-48: Visualizar a lista de produtos disponíveis', {
  41  |         tag: ['@regression'],
  42  |     }, async ({ page }) => {
  43  | 
  44  |        await test.step('Then o sistema deve apresentar a lista de produtos disponíveis', async () => {
  45  |         await expect(produtosPage.listaProdutos).toBeVisible();
  46  |        });
  47  | 
  48  |     });
  49  | 
  50  |     test('@AQ-TC-49: Verificar as informações apresentadas nos produtos', {
  51  |     tag: ['@regression'],
  52  |     }, async ({ page }) => {
  53  | 
  54  |         const quantidadeProdutos = await produtosPage.produtos.count();
  55  |        
  56  |         for (let i = 0; i < quantidadeProdutos; i++) {
  57  |             const produto = produtosPage.produtos.nth(i);
  58  | 
  59  |             await test.step('Then cada produto apresentado deve conter um nome', async () => {
  60  |                 const nome = produto.locator('p').first();;
  61  |                 await expect(nome).toBeVisible();
  62  |                 await expect(nome).not.toBeEmpty();
  63  |             });
  64  | 
  65  |             await test.step('And cada produto apresentado deve conter um preço', async () => {
  66  |                 const preco = produto.locator('.productinfo h2');
  67  |                 await expect(preco).toBeVisible();
  68  |                 await expect(preco).not.toBeEmpty();
  69  |             });
  70  | 
  71  |             await test.step('And cada produto apresentado deve conter uma imagem', async () => {
  72  |                 const imagem = produto.locator('img');
  73  |                 await expect(imagem).toBeVisible();
  74  |                 await expect(imagem).toHaveAttribute('src', /.+/);
  75  |             });
  76  |         }
  77  | 
  78  |     });
  79  | 
  80  |     test('@AQ-TC-50: Visualizar a opção de detalhes de um produto', {
  81  |     tag: ['@regression'],
  82  |     }, async ({ page }) => {
  83  | 
  84  |        await test.step('When visualizar um produto disponível', async () => {
  85  |             await expect(produtosPage.viewProduct).toBeVisible();
  86  |        });
  87  | 
  88  |        await test.step('Then o sistema deve apresentar a opção de visualizar os detalhes do produto', async () => {
  89  |             await produtosPage.visualizarProduto();
  90  | 
  91  |             console.log('Quantidade de links View Product:', await produtosPage.viewProduct.count());
  92  |             await expect(produtosPage.availability).toBeVisible();
  93  |        });
  94  | 
  95  |     });
  96  | 
  97  |     test('@AQ-TC-51: Acessar os detalhes de um produto', {
  98  |     tag: ['@regression'],
  99  |     }, async ({ page }) => {
  100 | 
  101 |         //obtenção do texto
  102 |         const produto = produtosPage.produtos.first();
  103 | 
  104 |         const nome = await produto.locator('.productinfo p').innerText();
  105 |         const preco = await produto.locator('.productinfo h2').innerText();
  106 |         
  107 |        await test.step('When selecionar a opção de visualizar os detalhes de um produto', async () => {
  108 |             await produtosPage.visualizarProduto();
  109 |        });
  110 | 
  111 |        await test.step('Then o sistema deve apresentar a página de detalhes do produto selecionado', async () => {
  112 |             await expect(produtosPage.availability).toBeVisible();
  113 |             await expect(produtosPage.condition).toBeVisible();
  114 |             await expect(produtosPage.brand).toBeVisible();
  115 |        });
  116 | 
  117 |        await test.step('And as informações apresentadas devem corresponder ao produto selecionado', async () => {
  118 |             await expect(produtosPage.nomeProduto).toHaveText(nome);
  119 |             await expect(produtosPage.precoProduto).toHaveText(preco);
  120 |        });
  121 | 
  122 |     });
  123 | 
```