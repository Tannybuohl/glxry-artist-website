export interface ResolvedTrack {
  id: string;
  songId: string;
  displayTitle: string;
  slug: string;
  bandlabTrackUrl: string;
  coverUrl: string;
  audioUrl: string;
  revisionId: string;
  durationSeconds: number;
  durationLabel?: string;
  plays?: number;
  featuredArtist?: string;
  isVelvetNoel?: boolean;
}

export interface BandLabCatalogData {
  userId: string;
  velvetNoelTracks: ResolvedTrack[];
  topTracks: ResolvedTrack[];
  catalogTracks: ResolvedTrack[];
}

export interface ReleaseSpec {
  title: string;
  date: string;
  kind?: string;
}

export const ARTIST_PROFILE = {
  name: 'GLXRY',
  role: 'Vocalist & Songwriter',
  location: 'Dallas, TX, USA',
  locationShort: 'Dallas, TX',
  bandlabUserId: '81493767-e170-e711-80c2-0003ff466a36',
  bandlabUsername: 'xavierglxry',
  bandlabHandle: '@xavierglxry',
  bandlabUrl: 'https://www.bandlab.com/xavierglxry',
  instagramHandle: '@glxrymusic',
  instagramUrl: 'https://www.instagram.com/glxrymusic/',
  bioQuote: '"Mahongany Cream"🥮🤎|Jesus Christ|DM for features.',
  joinedDate: '25 Jul 2017',
  profilePhoto:
    'https://images.cdn.bandlab.com/v1.0/users/7f4ac4b7-d780-4220-82ba-3939f3e196a5/',
  bannerPhoto:
    'https://images.cdn.bandlab.com/v1.0/userbackgrounds/3b426f05-ebe8-4d53-8fb4-0fb040719645/',
  stats: {
    followers: 485,
    following: 20,
    totalPlays: 3142,
    totalTracks: 48,
  },
  genres: [
    'Pop',
    'Hip Hop',
    'R&B & Soul',
    'Funk',
    'Christian & Gospel',
    'Trap',
  ] as const,
  collaborators: ['JC Noir', 'Ambi', 'MIILA', 'Charliebenz'] as const,
} as const;

export const VELVET_NOEL = {
  title: 'Mahogany Cream: Velvet Noel',
  releaseDate: '14 Nov 2026',
  edition: 'Deluxe',
  description:
    'Merry Christmas to all and to all a Merry Christmas!!!🎄🎁 I gift you the deluxe to Mahogany Cream. Velvet Noel✨',
  coverUrl:
    'https://bl-prod-images.azureedge.net/v1.3/albums/60b33410-14e7-4c37-a17e-b0e04f34aac4/',
  albumId: '64e59458-e0df-f111-91f2-70a8a56ceb21',
  tracks: [
    {
      id: 'velvet-play-in-the-snow',
      songId: '64d74cb3-b224-41a9-ae36-e7a09e369931',
      displayTitle: 'Play In The Snow',
      slug: 'play-in-the-snow-cbff4bd3',
      bandlabTrackUrl: 'https://www.bandlab.com/track/play-in-the-snow-cbff4bd3',
      coverUrl:
        'https://bl-prod-images.azureedge.net/v1.0/songs/c20b6388-14b4-4f6c-b096-c6e4ebc5393e/',
      audioUrl:
        'https://static.bandlab.com/revisions-formatted/a47dd33d-7612-4180-b385-7b406dabe963/a47dd33d-7612-4180-b385-7b406dabe963.m4a',
      revisionId: '44eb7022-2323-443d-874e-5189a9faeb97',
      durationSeconds: 236.8,
      durationLabel: '3:57',
      plays: 31,
      isVelvetNoel: true,
    },
    {
      id: 'velvet-home-for-christmas',
      songId: 'd87416f9-e9c7-f011-8196-000d3a96100f',
      displayTitle: 'Home For Christmas',
      slug: 'home-for-christmas-e164263b',
      bandlabTrackUrl:
        'https://www.bandlab.com/track/home-for-christmas-e164263b',
      coverUrl:
        'https://bl-prod-images.azureedge.net/v1.0/songs/547ed1da-4776-4dc6-8039-e2ed771d6af7/',
      audioUrl:
        'https://static.bandlab.com/revisions-formatted/ed4e9aa0-e6d2-48a4-82c0-f67d4c13ea44/ed4e9aa0-e6d2-48a4-82c0-f67d4c13ea44.m4a',
      revisionId: 'b807767c-b3e5-40b2-a10e-d7f7a828bd33',
      durationSeconds: 201.49,
      durationLabel: '3:21',
      plays: 3,
      isVelvetNoel: true,
    },
    {
      id: 'velvet-play-in-the-snow-acapella',
      songId: 'c24424de-c0c8-4634-a0e0-9f524dc6e422',
      displayTitle: 'Play In The Snow (Acapella)',
      slug: 'play-in-the-snow-acapella-a975fc8c',
      bandlabTrackUrl:
        'https://www.bandlab.com/track/play-in-the-snow-acapella-a975fc8c',
      coverUrl:
        'https://bl-prod-images.azureedge.net/v1.0/songs/c20b6388-14b4-4f6c-b096-c6e4ebc5393e/',
      audioUrl:
        'https://static.bandlab.com/revisions-formatted/8d5fddac-5ff9-4617-abe7-d560638e4e4c/8d5fddac-5ff9-4617-abe7-d560638e4e4c.m4a',
      revisionId: 'e928aafd-962c-4bc2-9571-5223d055e681',
      durationSeconds: 180.43,
      durationLabel: '3:00',
      plays: 3,
      isVelvetNoel: true,
    },
  ] satisfies ResolvedTrack[],
} as const;

export const TOP_TRACKS: ResolvedTrack[] = [
  {
    id: 'top-familiar',
    songId: 'dd145386-2003-410c-a72b-80d9a4a81790',
    displayTitle: 'Familiar',
    slug: 'familiar-d733770f',
    bandlabTrackUrl: 'https://www.bandlab.com/track/familiar-d733770f',
    coverUrl:
      'https://bl-prod-images.azureedge.net/v1.0/songs/af4eae29-6fde-45e0-9c83-b38a5815a808/',
    audioUrl:
      'https://static.bandlab.com/revisions-formatted/87820d96-3270-41cb-998c-e5cceae4e7be/87820d96-3270-41cb-998c-e5cceae4e7be.m4a',
    revisionId: '0d60442a-e340-43fb-b77e-8997b459ae19',
    durationSeconds: 182.22,
  },
  {
    id: 'top-cold-sweats',
    songId: '3e53c01c-fe97-f011-8e62-000d3aa6e7e5',
    displayTitle: 'Cold Sweats (feat. Ambi)',
    slug: 'ordinary-feat-ambi-4e345304',
    bandlabTrackUrl:
      'https://www.bandlab.com/track/ordinary-feat-ambi-4e345304',
    coverUrl:
      'https://bl-prod-images.azureedge.net/v1.0/songs/94d3b44d-4914-45d0-aac6-723946284971/',
    audioUrl:
      'https://static.bandlab.com/revisions-formatted/59f7e4f9-adad-debd-bfb8-82976d162cfe/59f7e4f9-adad-debd-bfb8-82976d162cfe.m4a',
    revisionId: 'd241e385-66ab-f011-8e64-6045bd354e91',
    durationSeconds: 222.12,
    featuredArtist: 'Ambi',
  },
  {
    id: 'top-mahogany',
    songId: 'f17fdef6-191a-4981-98fc-f8854ed36ab1',
    displayTitle: 'Mahogany (feat. JC Noir)',
    slug: 'mahogany-ba58bc5e',
    bandlabTrackUrl: 'https://www.bandlab.com/track/mahogany-ba58bc5e',
    coverUrl:
      'https://bl-prod-images.azureedge.net/v1.0/songs/24fd4207-2040-4652-9738-76fd7031a7c0/',
    audioUrl:
      'https://static.bandlab.com/revisions-formatted/7d2d6ef4-1f47-48cf-ab6e-57a8b47fa8c3/7d2d6ef4-1f47-48cf-ab6e-57a8b47fa8c3.m4a',
    revisionId: '37cca8a1-9dde-4173-a3bd-305752284c62',
    durationSeconds: 196.93,
    featuredArtist: 'JC Noir',
  },
];

export const CATALOG_TRACKS: ResolvedTrack[] = [
  {
    id: 'cat-keep-you-close',
    songId: '74831e46-46bf-46a5-a6d1-49bdf805ea34',
    displayTitle: 'Keep You Close',
    slug: 'keep-me-close-f9fb757e',
    bandlabTrackUrl: 'https://www.bandlab.com/track/keep-me-close-f9fb757e',
    coverUrl:
      'https://bl-prod-images.azureedge.net/v1.0/songs/05c840a2-24ae-418b-8ba4-37fed92a254b/',
    audioUrl:
      'https://static.bandlab.com/revisions-formatted/184a3936-ea4b-475c-9f70-92ab85530525/184a3936-ea4b-475c-9f70-92ab85530525.m4a',
    revisionId: 'bf9ee41b-eb21-4e73-851d-d6d7dc51f3e5',
    durationSeconds: 220.45,
  },
  {
    id: 'cat-keep-me-around',
    songId: '3bb968f9-2a85-40eb-8233-c44fbf6bb073',
    displayTitle: 'Keep Me Around',
    slug: 'keep-me-around-f5219425',
    bandlabTrackUrl: 'https://www.bandlab.com/track/keep-me-around-f5219425',
    coverUrl:
      'https://bl-prod-images.azureedge.net/v1.0/songs/996d6803-5d0a-42b6-877a-04e349fdcec4/',
    audioUrl:
      'https://static.bandlab.com/revisions-formatted/e2405634-3704-4859-aa6d-fa92584f1a52/e2405634-3704-4859-aa6d-fa92584f1a52.m4a',
    revisionId: '0eb8218e-5b6e-4822-82aa-5af4a2ed943d',
    durationSeconds: 200.31,
  },
  {
    id: 'cat-honey-dew',
    songId: '65e0ffba-e261-45f3-a768-f80df9d765d0',
    displayTitle: 'Honey Dew',
    slug: 'honey-dew-beeccbf2',
    bandlabTrackUrl: 'https://www.bandlab.com/track/honey-dew-beeccbf2',
    coverUrl:
      'https://bl-prod-images.azureedge.net/v1.0/songs/7c67228a-64fc-4962-8c55-24c1e136649c/',
    audioUrl:
      'https://static.bandlab.com/revisions-formatted/97c19c21-0599-4170-b61b-2f51be22ee94/97c19c21-0599-4170-b61b-2f51be22ee94.m4a',
    revisionId: '2f1a9b69-a06a-4065-93cf-12ffc609ef8c',
    durationSeconds: 179.05,
  },
  {
    id: 'cat-candlelight-love',
    songId: 'f94fb3bd-b0d6-4e82-b9aa-245f95ce5c3f',
    displayTitle: 'Candlelight Love',
    slug: 'candlelight-love-fe9eb80f',
    bandlabTrackUrl: 'https://www.bandlab.com/track/candlelight-love-fe9eb80f',
    coverUrl:
      'https://bl-prod-images.azureedge.net/v1.0/songs/fa40e4f5-3875-42f7-ab94-3901334ade8b/',
    audioUrl:
      'https://static.bandlab.com/revisions-formatted/8fd83ee9-87d0-4d5d-9fb1-4ea1ce351c11/8fd83ee9-87d0-4d5d-9fb1-4ea1ce351c11.m4a',
    revisionId: 'ab8380e8-0ae4-465d-bf2c-8706d9d6aca6',
    durationSeconds: 134.04,
  },
  {
    id: 'cat-lean-on-me-child',
    songId: '5c768ef6-c09f-f011-8e64-6045bd354e91',
    displayTitle: 'Lean On Me Child',
    slug: 'lean-on-me-child-1bce02ba',
    bandlabTrackUrl: 'https://www.bandlab.com/track/lean-on-me-child-1bce02ba',
    coverUrl:
      'https://bl-prod-images.azureedge.net/v1.0/songs/6d97ec45-3ee9-4e81-b946-ee32a1badce8/',
    audioUrl:
      'https://static.bandlab.com/revisions-formatted/b9217650-afe1-ec82-9f53-1313ab611f37/b9217650-afe1-ec82-9f53-1313ab611f37.m4a',
    revisionId: '53eac3c6-c49f-f011-8e64-6045bd354e91',
    durationSeconds: 190.55,
  },
  {
    id: 'cat-praying-child',
    songId: 'cat-praying-child',
    displayTitle: 'Praying Child',
    slug: '',
    bandlabTrackUrl: 'https://www.bandlab.com/xavierglxry',
    coverUrl:
      'https://bl-prod-images.azureedge.net/v1.3/tracks/4a878ab6-606e-468a-89ed-dd076d4f80c9/',
    audioUrl:
      'https://static.bandlab.com/revisions-formatted/a674585d-5890-4604-9e45-e8b5549ee0ab/a674585d-5890-4604-9e45-e8b5549ee0ab.m4a',
    revisionId: '311f55b3-cc7e-f011-b480-000d3aa44c65',
    durationSeconds: 237.65,
  },
  {
    id: 'cat-whats-inside-of-me',
    songId: '3a9759b9-a99c-f011-8e64-6045bd354e91',
    displayTitle: "What's inside of me (feat. MIILA)",
    slug: 'whats-inside-of-me-e1a3632f',
    bandlabTrackUrl:
      'https://www.bandlab.com/track/whats-inside-of-me-e1a3632f',
    coverUrl:
      'https://bl-prod-images.azureedge.net/v1.0/songs/15d821ac-5b0f-4bcd-8964-2e41afba2eb9/',
    audioUrl:
      'https://static.bandlab.com/revisions-formatted/c74f1e72-2867-a904-2cd7-4d87d1b167aa/c74f1e72-2867-a904-2cd7-4d87d1b167aa.m4a',
    revisionId: '16ab4076-6ea0-f011-8e64-6045bd354e91',
    durationSeconds: 172.29,
    featuredArtist: 'MIILA',
  },
  {
    id: 'cat-love-you',
    songId: '04bd827e-5883-f011-b480-6045bd35f0e2',
    displayTitle: 'Love you (feat. Charliebenz)',
    slug: 'love-you-feat-charliebenz-71b3010b',
    bandlabTrackUrl:
      'https://www.bandlab.com/track/love-you-feat-charliebenz-71b3010b',
    coverUrl:
      'https://bl-prod-images.azureedge.net/v1.0/songs/7f0c52a0-5520-4c56-aaee-c1a68ebc89bc/',
    audioUrl:
      'https://static.bandlab.com/revisions-formatted/1ceca94e-f0c6-4a00-b70a-503b6515fc47/1ceca94e-f0c6-4a00-b70a-503b6515fc47.m4a',
    revisionId: '06bd827e-5883-f011-b480-6045bd35f0e2',
    durationSeconds: 134.04,
    featuredArtist: 'Charliebenz',
  },
  {
    id: 'cat-candy-guidance',
    songId: '68f00c77-8b66-f011-8dc9-000d3a960be3',
    displayTitle: 'Candy Guidance',
    slug: 'candy-guidance-6157ec0a',
    bandlabTrackUrl: 'https://www.bandlab.com/track/candy-guidance-6157ec0a',
    coverUrl:
      'https://bl-prod-images.azureedge.net/v1.0/songs/f00ac4d2-c564-4441-8cdc-feca3061146a/',
    audioUrl:
      'https://static.bandlab.com/revisions-formatted/ac14d4db-f283-46c2-b118-69ba4b587dad/ac14d4db-f283-46c2-b118-69ba4b587dad.m4a',
    revisionId: '4f836fb8-5772-f011-b480-000d3aa44c65',
    durationSeconds: 74.02,
  },
  {
    id: 'cat-poetry-pill',
    songId: '1984fa33-c51f-f011-8b3d-000d3aa44618',
    displayTitle: 'Poetry Pill',
    slug: 'poetry-pill-a38751d6',
    bandlabTrackUrl: 'https://www.bandlab.com/track/poetry-pill-a38751d6',
    coverUrl:
      'https://bl-prod-images.azureedge.net/v1.0/songs/1190e520-e92f-435f-9872-2d32d2234971/',
    audioUrl:
      'https://static.bandlab.com/revisions-formatted/7f1581cb-97cd-4fd0-8a83-8b6b543f4971/7f1581cb-97cd-4fd0-8a83-8b6b543f4971.m4a',
    revisionId: '1ef245d2-d01f-f011-8b3d-000d3aa44618',
    durationSeconds: 248.64,
  },
  {
    id: 'cat-crashing-down',
    songId: 'a961d1a1-8758-ed11-819a-000d3a3eefd0',
    displayTitle: 'Crashing down',
    slug: 'crashing-down-a13e0ebd',
    bandlabTrackUrl: 'https://www.bandlab.com/track/crashing-down-a13e0ebd',
    coverUrl:
      'https://bl-prod-images.azureedge.net/v1.0/songs/7098053a-3ef1-4f68-b413-a5084386a2f0/',
    audioUrl:
      'https://static.bandlab.com/revisions-formatted/e5449a4e-4c85-46ca-8e8c-5be0d6f59f1d/e5449a4e-4c85-46ca-8e8c-5be0d6f59f1d.m4a',
    revisionId: 'f4eacc08-10ee-ee11-aaf0-000d3aa5105b',
    durationSeconds: 165.41,
  },
  {
    id: 'cat-the-best',
    songId: '61ecd2b5-2c83-ee11-b75e-000d3a428fff',
    displayTitle: 'The Best',
    slug: 'the-best-51c49423',
    bandlabTrackUrl: 'https://www.bandlab.com/track/the-best-51c49423',
    coverUrl:
      'https://bl-prod-images.azureedge.net/v1.0/songs/608c2034-2397-4444-bfa0-8daceef1c483/',
    audioUrl:
      'https://static.bandlab.com/revisions-formatted/279455b1-1027-46b1-a4a9-f02e7627b6fc/279455b1-1027-46b1-a4a9-f02e7627b6fc.m4a',
    revisionId: '060e0486-259e-ee11-8926-000d3a428257',
    durationSeconds: 222.12,
  },
  {
    id: 'cat-cry-for-you',
    songId: 'b1a25e1a-7b8b-f011-b480-6045bd35f0e2',
    displayTitle: 'Cry for you',
    slug: 'cry-for-you-599db725',
    bandlabTrackUrl: 'https://www.bandlab.com/track/cry-for-you-599db725',
    coverUrl:
      'https://images.cdn.bandlab.com/v1.0/users/7f4ac4b7-d780-4220-82ba-3939f3e196a5/',
    audioUrl:
      'https://static.bandlab.com/revisions-formatted/968ef6b8-e9b9-4755-9bbf-90a1f6c8ecc2/968ef6b8-e9b9-4755-9bbf-90a1f6c8ecc2.m4a',
    revisionId: '37cbc8c3-c4ec-f011-8d4d-002248444940',
    durationSeconds: 183.8,
  },
];

export const STATIC_CATALOG: BandLabCatalogData = {
  userId: ARTIST_PROFILE.bandlabUserId,
  velvetNoelTracks: VELVET_NOEL.tracks,
  topTracks: TOP_TRACKS,
  catalogTracks: CATALOG_TRACKS,
};

export const OTHER_RELEASES: ReleaseSpec[] = [
  { title: 'Mahogany Cream', kind: 'Album', date: '12 Mar 2026' },
  { title: 'Revitalized Embers: Heartburn', date: '4 Mar 2026' },
  { title: 'Candy Guided: Directions (Deluxe)', date: '2 Nov 2025' },
  { title: 'Invitation Only EP', date: '9 Sep 2025' },
  { title: 'The Son, Sons, & Daughters EP', date: '19 Aug 2025' },
  { title: 'Revitalized Embers', date: '5 Aug 2025' },
  { title: 'Poetry Pill', date: '18 Apr 2025' },
  { title: 'Chancellors Leveled Decision EP', date: '28 Apr 2024' },
];
