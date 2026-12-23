export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  tags: string[];
  imageUrl: string;
  readTime: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'How to Select Prepainted Steel by Substrate, Environment, Coating and Application',
    slug: 'how-to-select-prepainted-steel-substrate-coating-application',
    excerpt: 'A practical specification framework for comparing galvanized, galvalume and Zn-Al-Mg substrates, PE/SMP/HDP/PVDF coatings and functional finishes for architectural projects.',
    content: `
      <p>Prepainted steel is a system, not a single finish. The substrate, metallic coating, pretreatment, primer, topcoat, thickness, fabrication details and installation conditions all affect how the finished product performs. The starting point should be the building envelope and the project requirements, followed by a written specification agreed with the supplier.</p>
      <p>The product information below is based on Ma Steel's 2026 environmental architectural color-coated product catalogue. Huihuan International is an independent trading, sourcing and export service provider; it is not the manufacturer and is not an authorized Ma Steel agent.</p>

      <h3>1. Define the application and exposure first</h3>
      <p>Begin with how the sheet will be used: roofing, wall cladding, ceilings, doors, partitions, cleanroom enclosures, livestock buildings or another application. Then document the actual service environment.</p>
      <ul>
        <li><strong>Location and climate:</strong> coastal, industrial, humid, rural or other exposure conditions; rainfall, sunlight and temperature patterns.</li>
        <li><strong>Contact conditions:</strong> likely exposure to moisture, chemicals, cleaning agents, animal waste or food-processing environments.</li>
        <li><strong>Design details:</strong> roof pitch, drainage, overlaps, cut edges, fasteners, ventilation and places where water or debris may collect.</li>
        <li><strong>Fabrication and installation:</strong> bending, profiling, cutting, joining, handling and any site finishing.</li>
        <li><strong>Project requirements:</strong> applicable standards, design life, warranty conditions, fire and other project-specific documentation, colour and appearance.</li>
      </ul>
      <p>A coating selected without these inputs cannot be assumed to suit the building. Final material selection and specification must be confirmed with the supplier and the project's design, engineering and quality requirements.</p>

      <h3>2. Compare the four substrate families</h3>
      <p>The catalogue lists four substrate families: galvanized, galvalume, low-aluminum Zn-Al-Mg and high-aluminum Zn-Al-Mg. Do not choose by name alone. Ask the supplier to confirm the exact grade, metallic coating composition and coating mass, applicable standard, thickness limits and recommended use for each quoted option.</p>
      <ul>
        <li><strong>Galvanized steel:</strong> a zinc-coated substrate to evaluate against the project's corrosion environment, forming and coating requirements.</li>
        <li><strong>Galvalume steel:</strong> an aluminium-zinc coated substrate to assess for the intended exposure and fabrication details.</li>
        <li><strong>Low-aluminum Zn-Al-Mg:</strong> a zinc-aluminium-magnesium coating family; confirm the specific composition and product designation rather than treating all Zn-Al-Mg products as interchangeable.</li>
        <li><strong>High-aluminum Zn-Al-Mg:</strong> a distinct high-aluminium option within the catalogue and a separate subject for technical confirmation.</li>
      </ul>
      <p>For every option, ask how cut edges, scratches, fasteners, overlaps and trapped moisture will be addressed. The nominal topcoat alone does not determine corrosion performance.</p>

      <h3>3. Match the topcoat to exposure and maintenance expectations</h3>
      <p>The catalogue lists PE, SMP, HDP and PVDF topcoats with stated warranty periods of 10, 12, 15 and 20 years respectively. These are catalogue-stated warranty periods, not a guarantee for every project or a commitment by Huihuan. Any warranty remains subject to the applicable product terms, exposure limits, installation, maintenance and claim conditions; obtain and review the actual warranty document.</p>
      <p>When comparing topcoats, request the complete coating system: primer, pretreatment, topcoat, film thickness, reverse-side coating and any project test requirements. Colour retention, chalk resistance, gloss, forming and cleaning requirements should be evaluated together rather than reducing the decision to the warranty number.</p>

      <h3>4. Consider functional finishes only where they solve a defined need</h3>
      <p>The catalogue includes antibacterial and antiviral, antistatic, thermal-insulation and self-cleaning functional coatings. It also lists Hengmu for livestock and aquaculture applications and Jiecai for healthcare, cleanroom and food-related applications. Youcai, Younai and Youjing are additional named series in the catalogue.</p>
      <p>For a functional requirement, define the problem and ask for the exact product designation, supporting test evidence, test conditions, scope and limitations. A functional finish should not be substituted for the required substrate, coating mass, drainage, hygiene design or cleaning regime. Healthcare, food and livestock facilities may have their own regulatory and project requirements.</p>

      <h3>5. Confirm colour, appearance and reference samples</h3>
      <p>The catalogue states that more than 1,000 colours have been supplied. That figure describes catalogue colour supply history; it does not mean every colour is available for every order, substrate, finish or destination. Confirm the current colour code, gloss, surface texture, sample approval, batch tolerance and any minimum quantity before ordering. Retain the approved sample and agree how production colour differences will be measured and accepted.</p>

      <h3>6. Review application references without treating them as your case history</h3>
      <p>Catalogue application references include the Hong Kong-Zhuhai-Macao Bridge port inspection building, Shenzhen Metro Line 6 noise barriers, Kunming Convention &amp; Exhibition Center, Shun'an Yuanda prefabricated building industrial park and Yibin Chery new-energy vehicle production base. These illustrate applications recorded in Ma Steel's catalogue. They are not claims that Huihuan supplied those projects.</p>

      <h3>Selection checklist</h3>
      <ul>
        <li>Write down the application, exposure, fabrication method and project standards.</li>
        <li>Compare substrate family, grade, metallic coating and coating mass.</li>
        <li>Confirm pretreatment, primer, topcoat, film thickness and reverse-side finish.</li>
        <li>Review the actual warranty terms rather than relying only on the stated period.</li>
        <li>Verify functional-coating evidence and its suitability for the intended facility.</li>
        <li>Approve colour, gloss, samples, tolerances and inspection criteria in writing.</li>
        <li>Confirm the manufacturer, supply route and all final technical specifications with the supplier before purchase.</li>
      </ul>
    `,
    author: 'Huihuan Team',
    date: '2026-12-10',
    category: 'Buying Guides',
    tags: ['prepainted steel', 'color-coated steel', 'substrate selection', 'PVDF coating', 'architectural steel'],
    imageUrl: '/images/masteel/application-public.jpg',
    readTime: '9 min read'
  },
  {
    id: '2',
    title: 'Questions to Ask Before Requesting a Color-Coated Steel Quotation',
    slug: 'color-coated-steel-quotation-questions',
    excerpt: 'Avoid comparing incomplete offers. Use this quotation checklist for substrate, coating, standards, dimensions, colour, protective film, coil weight, packaging, destination and inspection.',
    content: `
      <p>Two quotations for “color-coated steel” are not comparable if one quotes a different substrate, coating mass, film build, width or packaging specification. Before requesting a price, prepare a written enquiry and ask every supplier to quote against the same basis. The checklist below will help you obtain a meaningful offer and clarify what happens before shipment.</p>
      <p>Huihuan International can support sourcing, supplier communication and export coordination as an independent trading and service provider. Product information in this guide comes from Ma Steel's 2026 environmental architectural color-coated product catalogue; Huihuan is not the manufacturer or an authorized Ma Steel agent.</p>

      <h3>1. Identify the product and manufacturer</h3>
      <ul>
        <li>Which catalogue series or product designation is being offered? The catalogue names Youcai, Younai and Youjing, as well as Hengmu and Jiecai for specific application areas.</li>
        <li>Who is the actual manufacturer, and which legal entity will sign the sales contract and receive payment?</li>
        <li>Is the offer for new production, stock or another supply route? Do not assume availability until the seller confirms it in writing for the requested quantity and specification.</li>
        <li>Which documents identify the product, batch and manufacturing source?</li>
      </ul>

      <h3>2. Define the substrate and metallic coating</h3>
      <p>Specify whether the requirement is galvanized, galvalume, low-aluminum Zn-Al-Mg or high-aluminum Zn-Al-Mg. Then ask for the steel grade, metallic coating designation, coating mass and applicable tolerances. Confirm that the quoted substrate is suitable for the project's corrosion environment, forming and final use. If the supplier proposes an alternative, request a written technical comparison and project approval before accepting it.</p>

      <h3>3. Specify the complete coating system</h3>
      <ul>
        <li>Topcoat type: PE, SMP, HDP, PVDF or a functional coating.</li>
        <li>Primer and pretreatment system, plus the reverse-side coating.</li>
        <li>Topcoat, primer and total film-thickness requirements and measurement method.</li>
        <li>Gloss, colour code, surface finish and approved sample reference.</li>
        <li>For antibacterial/antiviral, antistatic, thermal-insulation or self-cleaning properties: the exact performance claimed, supporting test report, test method and limitations.</li>
      </ul>
      <p>The catalogue lists 10, 12, 15 and 20-year stated warranty periods for PE, SMP, HDP and PVDF respectively. Ask whether the quoted product is eligible for the corresponding warranty and request the full terms. The period alone does not describe coverage, exclusions, claim procedures or maintenance obligations.</p>

      <h3>4. Confirm standards and technical documents</h3>
      <p>State the applicable product standard and grade required by the project. Ask the supplier to identify the standard and edition used for production and testing, and to confirm which test certificates, mill documents, coating reports or inspection records can be supplied. Do not assume that a certificate or test result exists merely because a product name appears in a catalogue. Any third-party certification or project approval should be verified against the actual manufacturer, product and production scope.</p>

      <h3>5. Lock down thickness, width and length</h3>
      <p>Include nominal thickness and tolerance, coating and substrate measurement basis, finished width and any slit-width tolerance. If the order requires cut lengths, sheets or fabricated profiles, state length, quantity, profile and fabrication tolerances separately. For coils, confirm whether width refers to raw coil width or finished effective width after profiling; these are not the same thing.</p>

      <h3>6. Agree on colour and protective film</h3>
      <p>Record the colour code and approved sample, including gloss and acceptable colour-difference criteria. Ask whether a protective film is recommended or included, its type, thickness or adhesion level if applicable, coverage, colour and removal guidance. Confirm that the film is compatible with the coating, profiling, storage conditions and installation schedule. Film residue or difficult removal can result from inappropriate selection, ageing or prolonged exposure, so agree the application and removal window with the supplier.</p>

      <h3>7. Clarify coil weight and quantity basis</h3>
      <ul>
        <li>Is quantity requested by tonnes, kilograms, square metres, linear metres, sheets or coils?</li>
        <li>What are the nominal and actual coil weights, and what weight or quantity tolerances apply?</li>
        <li>Are coil inner diameter, outer diameter and maximum weight constrained by the buyer's uncoiling or handling equipment?</li>
        <li>How will welds, joints, off-cuts, downgraded material and short lengths be treated?</li>
      </ul>
      <p>A price per tonne is not enough to calculate the number of usable sheets or covered area. Reconcile theoretical weight, actual shipped weight, yield and project quantity before approving the order.</p>

      <h3>8. Specify packaging and marking</h3>
      <p>Ask for packaging suitable for the intended transport and handling route: wrapping, edge and corner protection, waterproof protection, strapping, pallet or coil support, and lifting provisions. Confirm labels, coil numbers, heat or batch references, colour and quantity marking. If destination handling involves repeated transfers or long storage, describe those conditions and ask whether additional packing is needed.</p>

      <h3>9. State destination, delivery and commercial terms</h3>
      <p>Provide the destination port or delivery place, shipment quantity and preferred timing. Ask the seller to state the price currency, Incoterms or other delivery terms, what is included, and any packing, freight, insurance, handling or documentation charges separately. Confirm the shipment readiness date, validity of the quotation and the documents required for import and customs clearance. These details should be checked against the actual contract rather than assumed from a generic website description.</p>

      <h3>10. Define inspection and release before shipment</h3>
      <p>Agree who inspects the goods, which specifications and samples will be used, and whether inspection occurs before packing, after packing or both. Clarify sampling, measurement methods, acceptance tolerances, photograph and report requirements, and the treatment of nonconforming material. If an independent inspector or buyer representative will attend, include that requirement in the order and confirm notice and access arrangements.</p>

      <h3>Quotation request template</h3>
      <p>Send the following with your enquiry: application and project location; substrate family and grade; standard; total thickness and tolerance; width and length; coating system and film thickness; colour and gloss; protective film; quantity and coil-weight limits; packaging; destination and delivery terms; warranty and documents required; inspection and acceptance criteria. Ask the supplier to identify any exception to each item in writing.</p>
      <p>Finally, reconcile the proforma invoice, sales contract, technical data sheet, approved sample and inspection plan. Final suitability and specifications must be confirmed with the supplier and the project's requirements before production.</p>
    `,
    author: 'Huihuan Team',
    date: '2026-12-18',
    category: 'Quotation Guide',
    tags: ['color-coated steel', 'steel quotation', 'procurement checklist', 'coating mass', 'export inspection'],
    imageUrl: '/images/masteel/coils.jpg',
    readTime: '8 min read'
  }
];
