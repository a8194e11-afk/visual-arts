import type { Artist, Artwork, FNArtist, TeachingUnit, VC2ContentDescription } from '@/types/database';

export const mockArtists: Artist[] = [
  {
    artist_id: 'paul_cezanne',
    name_display: 'Paul Cézanne',
    life_dates: '1839–1906',
    birth_year: 1839,
    death_year: 1906,
    nationality: 'French',
    lineage: 'quiet_objects',
    public_domain_status: 'confirmed_pd',
    pd_entry_year: null,
    bio_short: 'French Post-Impressionist painter whose work laid the foundations of the transition from 19th-century Impressionism to 20th-century Cubism.',
    bio_long: 'Paul Cézanne (1839–1906) was a French artist and Post-Impressionist painter whose work laid the foundations for the transition from 19th-century conceptions of artistic endeavour to a new and radically different world of art in the 20th century. His repeated, obsessive exploration of still life subjects — particularly apples, bottles, and draped cloth — demonstrated how careful observation and structured composition could reveal the underlying geometry of the natural world.',
    art_historical_role: 'Bridge between Impressionism and Cubism; pioneer of structured observation in still life',
    influences: ['Camille Pissarro', 'Eugène Delacroix', 'Gustave Courbet'],
    influenced: ['Pablo Picasso', 'Georges Braque', 'Henri Matisse'],
    recommended_works: ['aw_cezanne_apples_1893', 'aw_cezanne_basket_1895', 'aw_cezanne_curtain_1895'],
    external_resources: [
      { type: 'museum_collection', name: 'Metropolitan Museum of Art', url: 'https://www.metmuseum.org/art/collection/search#!?q=cezanne&perPage=20&searchField=All', notes: '30+ works in open access' },
      { type: 'museum_collection', name: 'National Gallery of Art', url: 'https://www.nga.gov/collection/artist-info.1138.html', notes: 'Major collection of still lifes' }
    ],
    date_added: '2024-01-01',
    last_updated: '2024-01-01',
    status: 'published'
  },
  {
    artist_id: 'albrecht_durer',
    name_display: 'Albrecht Dürer',
    life_dates: '1471–1528',
    birth_year: 1471,
    death_year: 1528,
    nationality: 'German',
    lineage: 'self_as_subject',
    public_domain_status: 'confirmed_pd',
    pd_entry_year: null,
    bio_short: 'German Renaissance artist known for his prints, paintings, and theoretical treatises. Created some of the earliest and most iconic self-portraits in Western art.',
    bio_long: 'Albrecht Dürer (1471–1528) was a German painter, printmaker, and theorist of the German Renaissance. He is considered one of the greatest artists of the Northern Renaissance. Dürer\'s self-portraits are among the most remarkable in art history — he painted himself at ages 13, 22, 26, and 28, each time with increasing confidence and artistic ambition. His 1500 self-portrait, with its frontal pose and Christ-like composition, was revolutionary in asserting the artist\'s elevated status.',
    art_historical_role: 'Pioneer of the artist self-portrait as a statement of intellectual and creative identity',
    influences: ['Martin Schongauer', 'Giovanni Bellini', 'Andrea Mantegna'],
    influenced: ['Lucas Cranach', 'Hans Holbein', 'Rembrandt van Rijn'],
    recommended_works: ['aw_durer_self_1500', 'aw_durer_self_1498', 'aw_durer_self_1493'],
    external_resources: [
      { type: 'museum_collection', name: 'Metropolitan Museum of Art', url: 'https://www.metmuseum.org/art/collection/search#!?q=durer&perPage=20', notes: 'Extensive print collection' },
      { type: 'museum_collection', name: 'Alte Pinakothek Munich', url: 'https://www.sammlung.pinakothek.de/en/artist/albrecht-duerer', notes: 'Home of the 1500 Self-Portrait' }
    ],
    date_added: '2024-01-01',
    last_updated: '2024-01-01',
    status: 'published'
  }
];

export const mockArtworks: Artwork[] = [
  {
    artwork_id: 'aw_cezanne_apples_1893',
    title_original: 'Pommes et oranges',
    title_english: 'Apples and Oranges',
    artist_id: 'paul_cezanne',
    year_created: 'c. 1899',
    year_created_start: 1899,
    year_created_end: 1899,
    medium: 'Oil on canvas',
    dimensions: '74 × 93 cm',
    current_location: 'Musée d\'Orsay, Paris',
    image_url_high: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Nature_morte_aux_pommes_et_aux_oranges%2C_par_Paul_C%C3%A9zanne.jpg/960px-Nature_morte_aux_pommes_et_aux_oranges%2C_par_Paul_C%C3%A9zanne.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    image_url_thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Nature_morte_aux_pommes_et_aux_oranges%2C_par_Paul_C%C3%A9zanne.jpg/330px-Nature_morte_aux_pommes_et_aux_oranges%2C_par_Paul_C%C3%A9zanne.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    image_url_zoom: null,
    image_source: 'Wikimedia Commons',
    image_license: 'PublicDomain',
    image_credit_text: 'Paul Cézanne, Public domain, via Wikimedia Commons',
    source_url: 'https://commons.wikimedia.org/wiki/File:Paul_C%C3%A9zanne_-_Pommes_et_Oranges.jpg',
    lineage: 'quiet_objects',
    levels_applicable: ['7-8', '9-10'],
    strands_relevant: ['Exploring', 'Creating'],
    content_descriptions: ['VC2AVA8E01', 'VC2AVA8C01'],
    ccp_relevant: null,
    vce_pathway_link: 'Links to VCE Visual Arts Unit 1 AOS1 — Artworks and meaning',
    visual_conventions: ['color', 'composition', 'form', 'space', 'tone'],
    teaching_themes: ['observation', 'arrangement', 'colour relationships', 'structured composition'],
    learner_questions: {
      looking_questions: [
        'What do you notice first about the arrangement of fruit?',
        'How has Cézanne used colour to create a sense of depth?',
        'What shapes can you identify in the composition?'
      ],
      thinking_questions: [
        'Why might Cézanne have tilted the table surface?',
        'How does the white cloth connect different parts of the painting?',
        'What effect does the warm/cool colour contrast create?'
      ],
      connecting_questions: [
        'How could you use everyday objects to create a composition with similar visual tension?',
        'What would change if you rearranged these objects symmetrically?'
      ]
    },
    art_making_prompt: 'Arrange 5-7 everyday objects on a draped cloth. Create a painting or drawing that explores how overlapping forms and colour relationships can create visual tension.',
    cross_artist_links: ['aw_cezanne_basket_1895', 'aw_cezanne_curtain_1895'],
    date_added: '2024-01-01',
    last_updated: '2024-01-01',
    status: 'published'
  },
  {
    artwork_id: 'aw_cezanne_basket_1895',
    title_original: 'La Table de cuisine',
    title_english: 'The Kitchen Table (Still Life with Basket)',
    artist_id: 'paul_cezanne',
    year_created: '1888–1890',
    year_created_start: 1888,
    year_created_end: 1890,
    medium: 'Oil on canvas',
    dimensions: '65 × 80 cm',
    current_location: 'Musée d\'Orsay, Paris',
    image_url_high: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/La_Table_de_cuisine%2C_par_Paul_C%C3%A9zanne%2C_mus%C3%A9e_d%27Orsay%2C_Yorck.jpg/960px-La_Table_de_cuisine%2C_par_Paul_C%C3%A9zanne%2C_mus%C3%A9e_d%27Orsay%2C_Yorck.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    image_url_thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/La_Table_de_cuisine%2C_par_Paul_C%C3%A9zanne%2C_mus%C3%A9e_d%27Orsay%2C_Yorck.jpg/330px-La_Table_de_cuisine%2C_par_Paul_C%C3%A9zanne%2C_mus%C3%A9e_d%27Orsay%2C_Yorck.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    image_url_zoom: null,
    image_source: 'Wikimedia Commons',
    image_license: 'PublicDomain',
    image_credit_text: 'Paul Cézanne, Public domain, via Wikimedia Commons',
    source_url: 'https://commons.wikimedia.org/wiki/File:Paul_C%C3%A9zanne_188.jpg',
    lineage: 'quiet_objects',
    levels_applicable: ['7-8'],
    strands_relevant: ['Exploring', 'Developing Practices', 'Creating'],
    content_descriptions: ['VC2AVA8E01', 'VC2AVA8D01', 'VC2AVA8C02'],
    ccp_relevant: null,
    vce_pathway_link: null,
    visual_conventions: ['composition', 'form', 'space', 'tone', 'texture'],
    teaching_themes: ['observation', 'multiple viewpoints', 'domestic space'],
    learner_questions: {
      looking_questions: [
        'What objects can you identify on the table?',
        'How does the basket create a focal point?',
        'What textures can you see in this painting?'
      ],
      thinking_questions: [
        'Why might Cézanne have included so many different objects?',
        'How does the perspective feel different from a photograph?',
        'What role does the white cloth play in the composition?'
      ],
      connecting_questions: [
        'What objects in your kitchen could tell a story about your family?',
        'How might you arrange everyday objects to create visual interest?'
      ]
    },
    art_making_prompt: 'Set up a still life using kitchen objects. Draw the same arrangement from three slightly different angles on one page, exploring how viewpoint changes our understanding of form.',
    cross_artist_links: ['aw_cezanne_apples_1893'],
    date_added: '2024-01-01',
    last_updated: '2024-01-01',
    status: 'published'
  },
  {
    artwork_id: 'aw_cezanne_curtain_1895',
    title_original: 'Nature morte au rideau',
    title_english: 'Still Life with Curtain',
    artist_id: 'paul_cezanne',
    year_created: 'c. 1895',
    year_created_start: 1895,
    year_created_end: 1895,
    medium: 'Oil on canvas',
    dimensions: '55 × 74.5 cm',
    current_location: 'Hermitage Museum, St Petersburg',
    image_url_high: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/C%C3%A9zanne%2C_Paul_-_Still_Life_with_a_Curtain.jpg/960px-C%C3%A9zanne%2C_Paul_-_Still_Life_with_a_Curtain.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    image_url_thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/C%C3%A9zanne%2C_Paul_-_Still_Life_with_a_Curtain.jpg/330px-C%C3%A9zanne%2C_Paul_-_Still_Life_with_a_Curtain.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    image_url_zoom: null,
    image_source: 'Wikimedia Commons',
    image_license: 'PublicDomain',
    image_credit_text: 'Paul Cézanne, Public domain, via Wikimedia Commons',
    source_url: 'https://commons.wikimedia.org/wiki/File:Paul_C%C3%A9zanne_176.jpg',
    lineage: 'quiet_objects',
    levels_applicable: ['9-10'],
    strands_relevant: ['Exploring', 'Creating', 'Presenting'],
    content_descriptions: ['VC2AVA10E01', 'VC2AVA10C01', 'VC2AVA10P01'],
    ccp_relevant: null,
    vce_pathway_link: 'Links to VCE Visual Arts Unit 2 — Art industry contexts',
    visual_conventions: ['color', 'composition', 'pattern', 'texture', 'space'],
    teaching_themes: ['pattern and texture', 'decorative vs structural', 'spatial ambiguity'],
    learner_questions: {
      looking_questions: [
        'How does the patterned curtain interact with the fruit?',
        'What different textures can you identify?',
        'Where does your eye travel in this composition?'
      ],
      thinking_questions: [
        'How does Cézanne use pattern to flatten or deepen space?',
        'Why might he have chosen a decorative curtain as a backdrop?',
        'How does this painting challenge traditional still life conventions?'
      ],
      connecting_questions: [
        'How could you use patterned fabric to create visual complexity in your own still life?',
        'What contemporary objects might create a similar tension between flat pattern and 3D form?'
      ]
    },
    art_making_prompt: 'Create a still life that combines patterned textiles with simple 3D objects. Explore how pattern can flatten space or create visual rhythm across your composition.',
    cross_artist_links: ['aw_cezanne_apples_1893', 'aw_cezanne_basket_1895'],
    date_added: '2024-01-01',
    last_updated: '2024-01-01',
    status: 'published'
  },
  {
    artwork_id: 'aw_durer_self_1500',
    title_original: 'Selbstbildnis im Pelzrock',
    title_english: 'Self-Portrait at Twenty-Eight (in Fur Coat)',
    artist_id: 'albrecht_durer',
    year_created: '1500',
    year_created_start: 1500,
    year_created_end: 1500,
    medium: 'Oil on lime panel',
    dimensions: '67.1 × 48.9 cm',
    current_location: 'Alte Pinakothek, Munich',
    image_url_high: '/artworks/durer_self_1500.jpg',
    image_url_thumb: '/artworks/durer_self_1500.jpg',
    image_url_zoom: null,
    image_source: 'Wikimedia Commons',
    image_license: 'PublicDomain',
    image_credit_text: 'Albrecht Dürer, Public domain, via Wikimedia Commons',
    source_url: 'https://commons.wikimedia.org/wiki/File:Albrecht_D%C3%BCrer_-_1500_self-portrait_(High_resolution_and_detail).jpg',
    lineage: 'self_as_subject',
    levels_applicable: ['7-8', '9-10'],
    strands_relevant: ['Exploring', 'Creating'],
    content_descriptions: ['VC2AVA8E01', 'VC2AVA10E01'],
    ccp_relevant: null,
    vce_pathway_link: 'Links to VCE Visual Arts Unit 1 — Identity and self-representation',
    visual_conventions: ['composition', 'tone', 'symbol', 'proportion', 'texture'],
    teaching_themes: ['identity', 'self-representation', 'status', 'the artist as creator'],
    learner_questions: {
      looking_questions: [
        'How is Dürer positioned in this portrait? What is unusual about the pose?',
        'What details of clothing and hair can you observe?',
        'How does the lighting direct your attention?'
      ],
      thinking_questions: [
        'Why might Dürer have chosen a frontal, symmetrical pose typically reserved for images of Christ?',
        'What does this self-portrait tell us about how Dürer saw his role as an artist?',
        'How does this compare to how people present themselves on social media today?'
      ],
      connecting_questions: [
        'If you were to create a self-portrait that communicated your identity and values, what pose, clothing, and setting would you choose?',
        'How do we use visual conventions today to communicate status or identity?'
      ]
    },
    art_making_prompt: 'Create a formal self-portrait that communicates something important about your identity. Consider pose, clothing, background, and symbolic objects. What do you want the viewer to understand about you?',
    cross_artist_links: ['aw_durer_self_1498', 'aw_durer_self_1493'],
    date_added: '2024-01-01',
    last_updated: '2024-01-01',
    status: 'published'
  },
  {
    artwork_id: 'aw_durer_self_1498',
    title_original: 'Selbstbildnis mit Landschaft',
    title_english: 'Self-Portrait at Twenty-Six',
    artist_id: 'albrecht_durer',
    year_created: '1498',
    year_created_start: 1498,
    year_created_end: 1498,
    medium: 'Oil on panel',
    dimensions: '52 × 41 cm',
    current_location: 'Museo del Prado, Madrid',
    image_url_high: '/artworks/durer_self_1498.jpg',
    image_url_thumb: '/artworks/durer_self_1498.jpg',
    image_url_zoom: null,
    image_source: 'Wikimedia Commons',
    image_license: 'PublicDomain',
    image_credit_text: 'Albrecht Dürer, Public domain, via Wikimedia Commons',
    source_url: 'https://commons.wikimedia.org/wiki/File:Albrecht_D%C3%BCrer_-_Selbstbildnis_mit_Landschaft.jpg',
    lineage: 'self_as_subject',
    levels_applicable: ['7-8'],
    strands_relevant: ['Exploring', 'Developing Practices'],
    content_descriptions: ['VC2AVA8E01', 'VC2AVA8D02'],
    ccp_relevant: null,
    vce_pathway_link: null,
    visual_conventions: ['color', 'composition', 'tone', 'texture', 'space'],
    teaching_themes: ['identity', 'aspiration', 'fashion', 'social status'],
    learner_questions: {
      looking_questions: [
        'What is Dürer wearing? How does his clothing compare to what an artist might typically wear?',
        'What can you see through the window behind him?',
        'How does Dürer present his hands?'
      ],
      thinking_questions: [
        'Why might Dürer have dressed as a wealthy gentleman rather than a working artist?',
        'What does the landscape through the window suggest about his travels?',
        'How does this portrait compare to his later 1500 self-portrait?'
      ],
      connecting_questions: [
        'How do you choose to present yourself differently in different contexts?',
        'What "costume" or styling choices communicate something about who you want to be?'
      ]
    },
    art_making_prompt: 'Create two self-portraits: one showing how others see you, and one showing how you see yourself. Consider what clothing, setting, and pose communicate about identity.',
    cross_artist_links: ['aw_durer_self_1500'],
    date_added: '2024-01-01',
    last_updated: '2024-01-01',
    status: 'published'
  },
  {
    artwork_id: 'aw_durer_self_1493',
    title_original: 'Selbstbildnis mit Eryngium',
    title_english: 'Self-Portrait with Eryngium Flower',
    artist_id: 'albrecht_durer',
    year_created: '1493',
    year_created_start: 1493,
    year_created_end: 1493,
    medium: 'Oil on parchment, transferred to canvas',
    dimensions: '56.5 × 44.5 cm',
    current_location: 'Musée du Louvre, Paris',
    image_url_high: '/artworks/durer_self_1493.jpg',
    image_url_thumb: '/artworks/durer_self_1493.jpg',
    image_url_zoom: null,
    image_source: 'Wikimedia Commons',
    image_license: 'PublicDomain',
    image_credit_text: 'Albrecht Dürer, Public domain, via Wikimedia Commons',
    source_url: 'https://commons.wikimedia.org/wiki/File:Albrecht_D%C3%BCrer_-_Selbstbildnis_mit_Eryngium.jpg',
    lineage: 'self_as_subject',
    levels_applicable: ['7-8', '9-10'],
    strands_relevant: ['Exploring', 'Creating', 'Presenting'],
    content_descriptions: ['VC2AVA8E01', 'VC2AVA8C02', 'VC2AVA10P01'],
    ccp_relevant: null,
    vce_pathway_link: null,
    visual_conventions: ['symbol', 'composition', 'line', 'tone'],
    teaching_themes: ['youth', 'symbolism', 'betrothal', 'early career'],
    learner_questions: {
      looking_questions: [
        'What is Dürer holding? What might this plant symbolise?',
        'How old does Dürer appear in this portrait?',
        'What expression does he have?'
      ],
      thinking_questions: [
        'This was painted when Dürer was 22. Why might a young artist create a self-portrait at this age?',
        'The eryngium flower was associated with fidelity. What might this tell us about the painting\'s purpose?',
        'How does this early work show Dürer developing his artistic identity?'
      ],
      connecting_questions: [
        'What object would you hold in a self-portrait to symbolise something important to you?',
        'How do artists today use symbolic objects in self-representation?'
      ]
    },
    art_making_prompt: 'Create a self-portrait holding an object that symbolises something meaningful about your life right now. Consider how the object\'s visual qualities (colour, texture, form) relate to what it represents.',
    cross_artist_links: ['aw_durer_self_1500', 'aw_durer_self_1498'],
    date_added: '2024-01-01',
    last_updated: '2024-01-01',
    status: 'published'
  }
];

export const mockFNArtists: FNArtist[] = [
  {
    fn_artist_id: 'vicki_couzens',
    artist_name: 'Vicki Couzens',
    nation_country: ['Gunditjmara', 'Keerray Woorroong'],
    region: 'Western Victoria',
    life_dates: null,
    practice_description: 'Vicki Couzens is a Gunditjmara/Keerray Woorroong artist, language worker, and cultural practitioner. Her practice spans painting, printmaking, installation, possum skin cloaks, and language revitalisation, drawing on deep cultural knowledge and Country.',
    description_source_url: 'https://www.vickicouzens.com/about',
    official_website: 'https://www.vickicouzens.com',
    representing_gallery_url: null,
    recommended_galleries: [
      { name: 'National Gallery of Victoria', url: 'https://www.ngv.vic.gov.au/explore/collection/artist/26435/', notes: 'Collection holdings' },
      { name: 'Koorie Heritage Trust', url: 'https://koorieheritagetrust.com.au/', notes: 'Cultural programs and exhibitions' }
    ],
    notable_collections: [
      { name: 'National Gallery of Victoria', url: 'https://www.ngv.vic.gov.au' },
      { name: 'National Gallery of Australia', url: 'https://nga.gov.au' }
    ],
    permission_status: 'links_only',
    external_image_only: true,
    context_notes_for_teachers: 'When teaching about Vicki Couzens\' work, centre the cultural knowledge and language revitalisation aspects of her practice. Her possum skin cloaks carry deep cultural significance — discuss the protocols around viewing and sharing images of cultural objects. Always identify her full cultural identity (Gunditjmara/Keerray Woorroong) rather than using generic terms.',
    ccp_relevance: ['VC2AVA8E02', 'VC2AVA10E02'],
    date_added: '2024-01-01',
    last_reviewed: '2024-01-01',
    reviewer_notes: null,
    status: 'published'
  }
];

export const mockContentDescriptions: VC2ContentDescription[] = [
  { cd_code: 'VC2AVA8E01', level: '7-8', strand: 'Exploring', description_text: 'Investigate ways that visual conventions, visual arts processes and materials are used to communicate ideas, perspectives and meaning in artworks created across cultures, times, places and other contexts', comment_text: 'Content descriptions from the Explore and Express Ideas strand and Respond and Interpret strand in VC1 have been combined to align with the Exploring strand in VC2.', is_first_nations: false, vce_link_notes: null, coverage_status: 'covered', external_resource_links: null },
  { cd_code: 'VC2AVA8E02', level: '7-8', strand: 'Exploring', description_text: 'Explore the diversity of artworks created by Aboriginal and Torres Strait Islander Peoples and culturally responsive approaches to creating artworks, including Indigenous Cultural and Intellectual Property rights', comment_text: 'Provides a focus on artworks by Aboriginal and Torres Strait Islander Peoples, including Indigenous Cultural and Intellectual Property rights', is_first_nations: true, vce_link_notes: null, coverage_status: 'covered', external_resource_links: null },
  { cd_code: 'VC2AVA8D01', level: '7-8', strand: 'Developing Practices', description_text: 'Develop and refine skills in visual arts practices using visual conventions, visual arts processes and materials to create artworks', comment_text: 'Changed to focus on the development and refinement of skills in visual arts practice', is_first_nations: false, vce_link_notes: null, coverage_status: 'covered', external_resource_links: null },
  { cd_code: 'VC2AVA8D02', level: '7-8', strand: 'Developing Practices', description_text: 'Reflect on, analyse and document their own and others\' visual arts practices to inform decisions they make in the exploration, development and resolution of their artworks', comment_text: 'Changed content description to broaden the understanding of visual arts practice.', is_first_nations: false, vce_link_notes: null, coverage_status: 'partial', external_resource_links: null },
  { cd_code: 'VC2AVA8C01', level: '7-8', strand: 'Creating', description_text: 'Select and manipulate visual conventions, visual arts processes and materials to create artworks', comment_text: 'Change in terminology to align with the definition of the strand.', is_first_nations: false, vce_link_notes: null, coverage_status: 'covered', external_resource_links: null },
  { cd_code: 'VC2AVA8C02', level: '7-8', strand: 'Creating', description_text: 'Explore, develop and refine artworks in a range of art forms and styles to communicate ideas, perspectives and meaning', comment_text: 'Terminology refers to creating artworks using visual arts practice and an understanding of communicating ideas and meaning', is_first_nations: false, vce_link_notes: null, coverage_status: 'covered', external_resource_links: null },
  { cd_code: 'VC2AVA8P01', level: '7-8', strand: 'Presenting', description_text: 'Curate and present examples of their visual arts practice and/or artworks to communicate ideas, perspectives and/or meaning to audiences', comment_text: 'Broadened to include an understanding of how the presentation of artworks are curated to communicate ideas, perspectives and meaning.', is_first_nations: false, vce_link_notes: 'Aligns with VCE Visual Arts knowledge and skills', coverage_status: 'partial', external_resource_links: null },
  { cd_code: 'VC2AVA10E01', level: '9-10', strand: 'Exploring', description_text: 'Investigate the ways that artists across cultures, times, places and other contexts develop personal expression in their visual arts practice to communicate and/or challenge ideas, perspectives and meaning', comment_text: 'Content descriptions from VC1 have been combined to align with the structure of the Exploring strand in VC2.', is_first_nations: false, vce_link_notes: 'Links to VCE Visual Arts, Media and Visual Communication Design', coverage_status: 'covered', external_resource_links: null },
  { cd_code: 'VC2AVA10E02', level: '9-10', strand: 'Exploring', description_text: 'Investigate the ways that Australian artists, including Aboriginal and Torres Strait Islander Peoples, celebrate and challenge multiple perspectives of Australian identity through their artworks and visual arts practice', comment_text: 'Relationship with content, key knowledge and key skills in VCE Visual Arts, Media and Visual Communication Design', is_first_nations: true, vce_link_notes: 'Links to VCE Visual Arts, Media and Visual Communication Design', coverage_status: 'covered', external_resource_links: null },
  { cd_code: 'VC2AVA10D01', level: '9-10', strand: 'Developing Practices', description_text: 'Experiment with visual conventions, visual arts processes and materials to develop and refine skills and personal expression to create artworks that communicate ideas, perspectives and meaning', comment_text: 'Broadened content description to align with the structure and definition of visual arts practice.', is_first_nations: false, vce_link_notes: 'Links to VCE Visual Arts, Media and Visual Communication Design', coverage_status: 'covered', external_resource_links: null },
  { cd_code: 'VC2AVA10D02', level: '9-10', strand: 'Developing Practices', description_text: 'Reflect on, analyse, evaluate and document the ways they and other visual artists respond to artworks and influences to inform and refine their own visual arts practice', comment_text: 'Content description has been reworded to align with the structure and definition of visual arts practice.', is_first_nations: false, vce_link_notes: 'Links to VCE Visual Arts, Media and Visual Communication Design', coverage_status: 'partial', external_resource_links: null },
  { cd_code: 'VC2AVA10C01', level: '9-10', strand: 'Creating', description_text: 'Plan, develop and resolve artworks that communicate ideas, perspectives and meaning', comment_text: 'Components from Present and Perform, Explore and Express Ideas, and Respond and Interpret strands in VC1 have been integrated.', is_first_nations: false, vce_link_notes: 'Links to VCE Visual Arts, Media and Visual Communication Design study designs', coverage_status: 'covered', external_resource_links: null },
  { cd_code: 'VC2AVA10C02', level: '9-10', strand: 'Creating', description_text: 'Select and apply visual conventions, visual arts processes and materials to create artworks that reflect personal expression, and communicate and/or challenge ideas, perspectives and meaning', comment_text: 'Provides the opportunity for students to understand how meaning is communicated and interpreted in artworks', is_first_nations: false, vce_link_notes: null, coverage_status: 'covered', external_resource_links: null },
  { cd_code: 'VC2AVA10P01', level: '9-10', strand: 'Presenting', description_text: 'Critique and evaluate art exhibits in a range of contexts to inform the curation and exhibition of their own and/or others\' artworks and/or visual arts practice', comment_text: 'Content description has been expanded to consider the curation and exhibition of artworks in different contexts.', is_first_nations: false, vce_link_notes: null, coverage_status: 'partial', external_resource_links: null }
];

export const mockTeachingUnits: TeachingUnit[] = [
  {
    unit_id: 'unit_quiet_objects_intro',
    unit_title: 'Quiet Objects: Seeing the Extraordinary in the Ordinary',
    unit_subtitle: 'An introduction to still life through Cézanne',
    lineage: 'quiet_objects',
    target_level: '7-8',
    duration_lessons: 4,
    duration_notes: '4 lessons of 50 minutes each',
    content_descriptions: ['VC2AVA8E01', 'VC2AVA8D01', 'VC2AVA8C01', 'VC2AVA8C02'],
    strands_covered: ['Exploring', 'Developing Practices', 'Creating'],
    ccp_relevant: null,
    learning_intention: 'Students will investigate how artists use visual conventions to transform everyday objects into meaningful compositions, and apply these conventions in their own still life artworks.',
    success_criteria: [
      'I can identify and describe visual conventions used in still life artworks',
      'I can explain how Cézanne used composition and colour to create meaning',
      'I can arrange and compose a still life that demonstrates understanding of visual conventions',
      'I can create an artwork that communicates ideas through the arrangement of everyday objects'
    ],
    featured_artworks: ['aw_cezanne_apples_1893', 'aw_cezanne_basket_1895', 'aw_cezanne_curtain_1895'],
    featured_artists: ['paul_cezanne'],
    lesson_sequence: [
      { lesson_number: 1, title: 'Looking Closely', duration_minutes: 50, warm_up: '5min — Quick sketch: draw an object from your pencil case without looking at your paper', main_activity: '30min — Guided looking at Cézanne still lifes using looking/thinking/connecting questions. Students annotate printed reproductions.', discussion: '10min — Share observations. Introduce visual conventions vocabulary.', exit_ticket: '5min — Name one visual convention Cézanne uses and explain its effect.', materials_needed: ['printed reproductions', 'annotation sheets', 'pencils'] },
      { lesson_number: 2, title: 'Arranging and Composing', duration_minutes: 50, warm_up: '5min — Rearrange 3 objects on your desk in the most interesting way possible', main_activity: '30min — Students set up still life arrangements in groups. Photograph from multiple angles. Select strongest composition and explain why.', discussion: '10min — Gallery walk of arrangements. Peer feedback on composition choices.', exit_ticket: '5min — Sketch your chosen composition with annotations about visual conventions.', materials_needed: ['still life objects', 'phones/cameras', 'sketchbooks'] },
      { lesson_number: 3, title: 'Building Form', duration_minutes: 50, warm_up: '5min — Tonal scale exercise: create 5 values from light to dark', main_activity: '35min — Begin artwork from chosen composition. Focus on building form through tone and colour mixing.', discussion: '5min — Mid-point check: identify one area to develop further.', exit_ticket: '5min — Photograph work in progress. Write one goal for next lesson.', materials_needed: ['chosen medium', 'still life setup', 'mixing palette'] },
      { lesson_number: 4, title: 'Refining and Reflecting', duration_minutes: 50, warm_up: '5min — Look at your work from across the room. What stands out?', main_activity: '30min — Continue and resolve artwork. Focus on refining details and overall composition.', discussion: '10min — Peer critique using visual conventions vocabulary. Written reflection.', exit_ticket: '5min — Complete artist statement: 3 sentences about your choices and intentions.', materials_needed: ['artwork in progress', 'reflection sheets'] }
    ],
    assessment_task: 'Submit completed still life artwork with a 150-word artist statement explaining your compositional choices and how you used visual conventions to communicate meaning.',
    resource_downloads: null,
    date_added: '2024-01-01',
    last_updated: '2024-01-01',
    status: 'published'
  }
];
