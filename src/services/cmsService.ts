import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  writeBatch,
} from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import {
  BRAND,
  CINEMATOGRAPHY_GALLERY,
  COMMERCIAL_VIDEOS,
  DOCUMENTARY_VIDEOS,
  EXPLAINER_SAAS_ITEMS,
  GalleryItem,
  HERO_METRICS,
  ORGANIZATIONS,
  PROCESS_CARDS,
  SCRIPT_ITEMS,
  SERVICES_LIST,
  ScriptItem,
  VideoItem,
} from '../data/siteData';
import {
  OperationType,
  auth,
  db,
  handleFirestoreError,
  isSafeMediaUrl,
  storage,
} from '../firebase';

export interface SiteProfileData {
  name: string;
  subtitle: string;
  tagline: string;
  statusBadge: string;
  heroLine1: string;
  heroLine2: string;
  heroHighlight: string;
  heroRoleLine: string;
  heroDescription: string;
  avatarUrl: string;
  email: string;
  phoneDisplay: string;
  whatsappNumber: string;
  location: string;
  socialYoutube: string;
  socialLinkedin: string;
  socialFacebook: string;
  socialPinterest: string;
}

export interface SiteMetricsData {
  viewsValue: string;
  viewsLabel: string;
  commercialsValue: string;
  commercialsLabel: string;
  mediaValue: string;
  mediaLabel: string;
  docsValue: string;
  docsLabel: string;
}

export interface ProcessCardData {
  id: string;
  number: string;
  title: string;
  quote: string;
  bullets: string[];
  badge: string;
  targetId: string;
  icon: 'pen' | 'scissors' | 'camera' | 'palette';
  bgImage: string;
  featured: boolean;
  order: number;
}

export interface OrganizationData {
  id: string;
  name: string;
  sublabel: string;
  monogram: string;
  logoUrl: string;
  order: number;
}

export interface ScriptData extends ScriptItem {
  featured: boolean;
  order: number;
}

export interface VideoData extends VideoItem {
  section: 'commercial' | 'explainer' | 'documentary';
  videoUrl: string;
  order: number;
}

export interface GalleryData extends GalleryItem {
  order: number;
}

export interface ServiceData {
  id: string;
  title: string;
  desc: string;
  icon: 'clapper' | 'sparkles' | 'film' | 'smartphone' | 'scissors' | 'video';
  featured: boolean;
  order: number;
}

export interface FullSiteData {
  profile: SiteProfileData;
  metrics: SiteMetricsData;
  processCards: ProcessCardData[];
  organizations: OrganizationData[];
  scripts: ScriptData[];
  videos: VideoData[];
  gallery: GalleryData[];
  services: ServiceData[];
}

export const BUILTIN_ASSETS = [
  { label: 'Portrait (Suit)', url: '/src/assets/images/rokon_hero_portrait_1797692252002.jpg' },
  { label: 'Editing Suite', url: '/src/assets/images/hero_cinema_suite_1797690730508.jpg' },
  { label: 'Honey Pour', url: '/src/assets/images/commercial_honey_product_1797692252107.jpg' },
  { label: 'Cashew Flatlay', url: '/src/assets/images/commercial_nuts_flatlay_1797692253295.jpg' },
  { label: 'Cocoa Pour', url: '/src/assets/images/commercial_spice_powder_1797692253219.jpg' },
  { label: 'Dhaka Night Street', url: '/src/assets/images/project_commercial_urban_1797690732459.jpg' },
  { label: 'River Boat Mist', url: '/src/assets/images/project_documentary_craft_1797690732589.jpg' },
  { label: 'Concert Stage', url: '/src/assets/images/project_music_stage_1797690732972.jpg' },
  { label: 'Editorial Linen', url: '/src/assets/images/project_fashion_editorial_1797690732888.jpg' },
  { label: 'Studio Setup BTS', url: '/src/assets/images/cinematography_studio_setup_1797692255607.jpg' },
  { label: 'Outdoor Gimbal BTS', url: '/src/assets/images/cinematography_bts_outdoor_1797692253715.jpg' },
];

export const DEFAULT_SITE_DATA: FullSiteData = {
  profile: {
    name: BRAND.name,
    subtitle: BRAND.subtitle,
    tagline: 'From script to screen.',
    statusBadge: 'Open for freelance projects & collaborations',
    heroLine1: 'Rokon',
    heroLine2: 'CineCut.',
    heroHighlight: 'Script to Screen.',
    heroRoleLine: 'Video Editor · Cinematographer · Motion Designer',
    heroDescription: `From script to screen, all your content needs at ${BRAND.name}.`,
    avatarUrl: BRAND.avatar,
    email: BRAND.email,
    phoneDisplay: BRAND.phoneDisplay,
    whatsappNumber: BRAND.whatsappNumber,
    location: BRAND.location,
    socialYoutube: 'https://youtube.com',
    socialLinkedin: 'https://linkedin.com',
    socialFacebook: 'https://facebook.com',
    socialPinterest: 'https://pinterest.com',
  },
  metrics: {
    viewsValue: HERO_METRICS[0].value,
    viewsLabel: HERO_METRICS[0].label,
    commercialsValue: HERO_METRICS[1].value,
    commercialsLabel: HERO_METRICS[1].label,
    mediaValue: HERO_METRICS[2].value,
    mediaLabel: HERO_METRICS[2].label,
    docsValue: HERO_METRICS[3].value,
    docsLabel: HERO_METRICS[3].label,
  },
  processCards: PROCESS_CARDS.map((card, idx) => ({
    id: `process-${idx + 1}`,
    number: card.number,
    title: card.title,
    quote: card.quote,
    bullets: [...card.bullets],
    badge: card.badge,
    targetId: card.targetId,
    icon: card.icon,
    bgImage: card.bgImage ?? '',
    featured: card.featured,
    order: idx,
  })),
  organizations: ORGANIZATIONS.map((org, idx) => ({
    id: `org-${idx + 1}`,
    name: org.name,
    sublabel: org.sublabel,
    monogram: org.monogram,
    logoUrl: '',
    order: idx,
  })),
  scripts: SCRIPT_ITEMS.map((item, idx) => ({
    ...item,
    featured: idx === 0,
    order: idx,
  })),
  videos: [
    ...COMMERCIAL_VIDEOS.map((v, idx) => ({
      ...v,
      section: 'commercial' as const,
      image: v.image ?? '',
      imageAlt: v.imageAlt ?? v.title,
      badgeText: v.badgeText ?? '',
      videoUrl: '',
      order: idx,
    })),
    ...EXPLAINER_SAAS_ITEMS.map((v, idx) => ({
      ...v,
      section: 'explainer' as const,
      image: v.image ?? '',
      imageAlt: v.imageAlt ?? v.title,
      badgeText: v.badgeText ?? '',
      videoUrl: '',
      order: idx,
    })),
    ...DOCUMENTARY_VIDEOS.map((v, idx) => ({
      ...v,
      section: 'documentary' as const,
      image: v.image ?? '',
      imageAlt: v.imageAlt ?? v.title,
      badgeText: v.badgeText ?? '',
      videoUrl: '',
      order: idx,
    })),
  ],
  gallery: CINEMATOGRAPHY_GALLERY.map((g, idx) => ({
    ...g,
    order: idx,
  })),
  services: SERVICES_LIST.map((s, idx) => ({
    id: `service-${idx + 1}`,
    title: s.title,
    desc: s.desc,
    icon: s.icon,
    featured: idx === 3,
    order: idx,
  })),
};

function sanitizeId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 100) || `item-${Date.now()}`;
}

function cleanUrl(raw: string): string {
  const trimmed = raw.trim();
  return isSafeMediaUrl(trimmed) ? trimmed : '';
}

function meta() {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Please sign in first to save changes.');
  return {
    updatedBy: uid,
    updatedAt: serverTimestamp(),
  };
}

export async function loadAllSiteData(): Promise<FullSiteData> {
  const result: FullSiteData = {
    profile: { ...DEFAULT_SITE_DATA.profile },
    metrics: { ...DEFAULT_SITE_DATA.metrics },
    processCards: [...DEFAULT_SITE_DATA.processCards],
    organizations: [...DEFAULT_SITE_DATA.organizations],
    scripts: [...DEFAULT_SITE_DATA.scripts],
    videos: [...DEFAULT_SITE_DATA.videos],
    gallery: [...DEFAULT_SITE_DATA.gallery],
    services: [...DEFAULT_SITE_DATA.services],
  };

  try {
    const [
      profileSnap,
      metricsSnap,
      processSnap,
      orgSnap,
      scriptsSnap,
      videosSnap,
      gallerySnap,
      servicesSnap,
    ] = await Promise.all([
      getDoc(doc(db, 'siteConfig', 'profile')),
      getDoc(doc(db, 'siteConfig', 'metrics')),
      getDocs(query(collection(db, 'processCards'), orderBy('order'), limit(20))),
      getDocs(query(collection(db, 'organizations'), orderBy('order'), limit(30))),
      getDocs(query(collection(db, 'scripts'), orderBy('order'), limit(40))),
      getDocs(query(collection(db, 'portfolioVideos'), orderBy('order'), limit(60))),
      getDocs(query(collection(db, 'galleryItems'), orderBy('order'), limit(60))),
      getDocs(query(collection(db, 'services'), orderBy('order'), limit(30))),
    ]);

    if (profileSnap.exists()) {
      const d = profileSnap.data();
      result.profile = {
        ...result.profile,
        name: String(d.name ?? result.profile.name),
        subtitle: String(d.subtitle ?? result.profile.subtitle),
        tagline: String(d.tagline ?? result.profile.tagline),
        statusBadge: String(d.statusBadge ?? result.profile.statusBadge),
        heroLine1: String(d.heroLine1 ?? result.profile.heroLine1),
        heroLine2: String(d.heroLine2 ?? result.profile.heroLine2),
        heroHighlight: String(d.heroHighlight ?? result.profile.heroHighlight),
        heroRoleLine: String(d.heroRoleLine ?? result.profile.heroRoleLine),
        heroDescription: String(d.heroDescription ?? result.profile.heroDescription),
        avatarUrl: cleanUrl(String(d.avatarUrl ?? result.profile.avatarUrl)),
        email: String(d.email ?? result.profile.email),
        phoneDisplay: String(d.phoneDisplay ?? result.profile.phoneDisplay),
        whatsappNumber: String(d.whatsappNumber ?? result.profile.whatsappNumber),
        location: String(d.location ?? result.profile.location),
        socialYoutube: cleanUrl(String(d.socialYoutube ?? result.profile.socialYoutube)),
        socialLinkedin: cleanUrl(String(d.socialLinkedin ?? result.profile.socialLinkedin)),
        socialFacebook: cleanUrl(String(d.socialFacebook ?? result.profile.socialFacebook)),
        socialPinterest: cleanUrl(String(d.socialPinterest ?? result.profile.socialPinterest)),
      };
    }

    if (metricsSnap.exists()) {
      const d = metricsSnap.data();
      result.metrics = {
        viewsValue: String(d.viewsValue ?? result.metrics.viewsValue),
        viewsLabel: String(d.viewsLabel ?? result.metrics.viewsLabel),
        commercialsValue: String(d.commercialsValue ?? result.metrics.commercialsValue),
        commercialsLabel: String(d.commercialsLabel ?? result.metrics.commercialsLabel),
        mediaValue: String(d.mediaValue ?? result.metrics.mediaValue),
        mediaLabel: String(d.mediaLabel ?? result.metrics.mediaLabel),
        docsValue: String(d.docsValue ?? result.metrics.docsValue),
        docsLabel: String(d.docsLabel ?? result.metrics.docsLabel),
      };
    }

    if (!processSnap.empty) {
      result.processCards = processSnap.docs.map((snap) => {
        const d = snap.data();
        return {
          id: snap.id,
          number: String(d.number ?? ''),
          title: String(d.title ?? ''),
          quote: String(d.quote ?? ''),
          bullets: Array.isArray(d.bullets) ? d.bullets.map(String) : [],
          badge: String(d.badge ?? ''),
          targetId: String(d.targetId ?? 'commercial'),
          icon: (d.icon as ProcessCardData['icon']) || 'pen',
          bgImage: cleanUrl(String(d.bgImage ?? '')),
          featured: Boolean(d.featured),
          order: Number(d.order ?? 0),
        };
      });
    }

    if (!orgSnap.empty) {
      result.organizations = orgSnap.docs.map((snap) => {
        const d = snap.data();
        return {
          id: snap.id,
          name: String(d.name ?? ''),
          sublabel: String(d.sublabel ?? ''),
          monogram: String(d.monogram ?? ''),
          logoUrl: cleanUrl(String(d.logoUrl ?? '')),
          order: Number(d.order ?? 0),
        };
      });
    }

    if (!scriptsSnap.empty) {
      result.scripts = scriptsSnap.docs.map((snap) => {
        const d = snap.data();
        return {
          id: snap.id,
          tag: String(d.tag ?? ''),
          title: String(d.title ?? ''),
          duration: String(d.duration ?? ''),
          client: String(d.client ?? ''),
          excerpt: String(d.excerpt ?? ''),
          scenes: Array.isArray(d.scenes) ? d.scenes : [],
          featured: Boolean(d.featured),
          order: Number(d.order ?? 0),
        };
      });
    }

    if (!videosSnap.empty) {
      result.videos = videosSnap.docs.map((snap) => {
        const d = snap.data();
        return {
          id: snap.id,
          section: (d.section as VideoData['section']) || 'commercial',
          title: String(d.title ?? ''),
          subtitle: String(d.subtitle ?? ''),
          role: String(d.role ?? ''),
          category: String(d.category ?? ''),
          ratio: d.ratio === '9:16' ? '9:16' : '16:9',
          duration: String(d.duration ?? '00:45'),
          durationSec: Number(d.durationSec ?? 45),
          image: cleanUrl(String(d.image ?? '')),
          imageAlt: String(d.imageAlt ?? ''),
          videoUrl: cleanUrl(String(d.videoUrl ?? '')),
          badgeText: String(d.badgeText ?? ''),
          description: String(d.description ?? ''),
          order: Number(d.order ?? 0),
        };
      });
    }

    if (!gallerySnap.empty) {
      result.gallery = gallerySnap.docs.map((snap) => {
        const d = snap.data();
        return {
          id: snap.id,
          title: String(d.title ?? ''),
          type: d.type === 'video' ? 'video' : 'photo',
          location: String(d.location ?? ''),
          image: cleanUrl(String(d.image ?? '')),
          imageAlt: String(d.imageAlt ?? ''),
          note: String(d.note ?? ''),
          order: Number(d.order ?? 0),
        };
      });
    }

    if (!servicesSnap.empty) {
      result.services = servicesSnap.docs.map((snap) => {
        const d = snap.data();
        return {
          id: snap.id,
          title: String(d.title ?? ''),
          desc: String(d.desc ?? ''),
          icon: (d.icon as ServiceData['icon']) || 'clapper',
          featured: Boolean(d.featured),
          order: Number(d.order ?? 0),
        };
      });
    }
  } catch (err) {
    console.warn('Using default portfolio content until Firestore is populated:', err);
  }

  return result;
}

export async function saveProfile(profile: SiteProfileData): Promise<void> {
  const path = 'siteConfig/profile';
  try {
    await setDoc(doc(db, 'siteConfig', 'profile'), {
      name: profile.name.slice(0, 80),
      subtitle: profile.subtitle.slice(0, 120),
      tagline: profile.tagline.slice(0, 160),
      statusBadge: profile.statusBadge.slice(0, 120),
      heroLine1: profile.heroLine1.slice(0, 60),
      heroLine2: profile.heroLine2.slice(0, 60),
      heroHighlight: profile.heroHighlight.slice(0, 80),
      heroRoleLine: profile.heroRoleLine.slice(0, 160),
      heroDescription: profile.heroDescription.slice(0, 320),
      avatarUrl: cleanUrl(profile.avatarUrl).slice(0, 600),
      email: profile.email.slice(0, 160),
      phoneDisplay: profile.phoneDisplay.slice(0, 40),
      whatsappNumber: profile.whatsappNumber.slice(0, 24),
      location: profile.location.slice(0, 120),
      socialYoutube: cleanUrl(profile.socialYoutube).slice(0, 400),
      socialLinkedin: cleanUrl(profile.socialLinkedin).slice(0, 400),
      socialFacebook: cleanUrl(profile.socialFacebook).slice(0, 400),
      socialPinterest: cleanUrl(profile.socialPinterest).slice(0, 400),
      ...meta(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveMetrics(metrics: SiteMetricsData): Promise<void> {
  const path = 'siteConfig/metrics';
  try {
    await setDoc(doc(db, 'siteConfig', 'metrics'), {
      viewsValue: metrics.viewsValue.slice(0, 20),
      viewsLabel: metrics.viewsLabel.slice(0, 60),
      commercialsValue: metrics.commercialsValue.slice(0, 20),
      commercialsLabel: metrics.commercialsLabel.slice(0, 60),
      mediaValue: metrics.mediaValue.slice(0, 20),
      mediaLabel: metrics.mediaLabel.slice(0, 60),
      docsValue: metrics.docsValue.slice(0, 20),
      docsLabel: metrics.docsLabel.slice(0, 60),
      ...meta(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveProcessCard(card: ProcessCardData): Promise<void> {
  const id = sanitizeId(card.id);
  const path = `processCards/${id}`;
  try {
    await setDoc(doc(db, 'processCards', id), {
      number: card.number.slice(0, 10),
      title: card.title.slice(0, 80),
      quote: card.quote.slice(0, 280),
      bullets: card.bullets.slice(0, 6).map((b) => b.slice(0, 160)),
      badge: card.badge.slice(0, 80),
      targetId: card.targetId.slice(0, 60),
      icon: card.icon,
      bgImage: cleanUrl(card.bgImage).slice(0, 600),
      featured: Boolean(card.featured),
      order: card.order,
      ...meta(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveOrganization(org: OrganizationData): Promise<void> {
  const id = sanitizeId(org.id);
  const path = `organizations/${id}`;
  try {
    await setDoc(doc(db, 'organizations', id), {
      name: org.name.slice(0, 100),
      sublabel: org.sublabel.slice(0, 100),
      monogram: org.monogram.slice(0, 6),
      logoUrl: cleanUrl(org.logoUrl).slice(0, 600),
      order: org.order,
      ...meta(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveScript(script: ScriptData): Promise<void> {
  const id = sanitizeId(script.id);
  const path = `scripts/${id}`;
  try {
    await setDoc(doc(db, 'scripts', id), {
      tag: script.tag.slice(0, 60),
      title: script.title.slice(0, 140),
      duration: script.duration.slice(0, 20),
      client: script.client.slice(0, 100),
      excerpt: script.excerpt.slice(0, 400),
      scenes: script.scenes.slice(0, 12),
      featured: Boolean(script.featured),
      order: script.order,
      ...meta(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveVideo(video: VideoData): Promise<void> {
  const id = sanitizeId(video.id);
  const path = `portfolioVideos/${id}`;
  try {
    await setDoc(doc(db, 'portfolioVideos', id), {
      section: video.section,
      title: video.title.slice(0, 120),
      subtitle: video.subtitle.slice(0, 160),
      role: video.role.slice(0, 200),
      category: video.category.slice(0, 60),
      ratio: video.ratio,
      duration: video.duration.slice(0, 20),
      durationSec: Math.max(1, Math.min(7200, Number(video.durationSec) || 45)),
      image: cleanUrl(video.image ?? '').slice(0, 600),
      imageAlt: (video.imageAlt ?? video.title).slice(0, 200),
      videoUrl: cleanUrl(video.videoUrl ?? '').slice(0, 600),
      badgeText: (video.badgeText ?? '').slice(0, 60),
      description: video.description.slice(0, 600),
      order: video.order,
      ...meta(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveGalleryItem(item: GalleryData): Promise<void> {
  const id = sanitizeId(item.id);
  const path = `galleryItems/${id}`;
  try {
    await setDoc(doc(db, 'galleryItems', id), {
      title: item.title.slice(0, 120),
      type: item.type,
      location: item.location.slice(0, 100),
      image: cleanUrl(item.image).slice(0, 600),
      imageAlt: item.imageAlt.slice(0, 200),
      note: item.note.slice(0, 320),
      order: item.order,
      ...meta(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveServiceItem(svc: ServiceData): Promise<void> {
  const id = sanitizeId(svc.id);
  const path = `services/${id}`;
  try {
    await setDoc(doc(db, 'services', id), {
      title: svc.title.slice(0, 100),
      desc: svc.desc.slice(0, 240),
      icon: svc.icon,
      featured: Boolean(svc.featured),
      order: svc.order,
      ...meta(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteCmsDoc(collectionName: string, docId: string): Promise<void> {
  const id = sanitizeId(docId);
  const path = `${collectionName}/${id}`;
  try {
    await deleteDoc(doc(db, collectionName, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function seedDefaultsToFirestore(data: FullSiteData): Promise<void> {
  const batch = writeBatch(db);
  const m = meta();

  batch.set(doc(db, 'siteConfig', 'profile'), {
    name: data.profile.name.slice(0, 80) || 'Rokon CineCut',
    subtitle: data.profile.subtitle.slice(0, 120),
    tagline: data.profile.tagline.slice(0, 160),
    statusBadge: data.profile.statusBadge.slice(0, 120),
    heroLine1: data.profile.heroLine1.slice(0, 60),
    heroLine2: data.profile.heroLine2.slice(0, 60),
    heroHighlight: data.profile.heroHighlight.slice(0, 80),
    heroRoleLine: data.profile.heroRoleLine.slice(0, 160),
    heroDescription: data.profile.heroDescription.slice(0, 320),
    avatarUrl: cleanUrl(data.profile.avatarUrl).slice(0, 600),
    email: data.profile.email.slice(0, 160),
    phoneDisplay: data.profile.phoneDisplay.slice(0, 40),
    whatsappNumber: data.profile.whatsappNumber.slice(0, 24),
    location: data.profile.location.slice(0, 120),
    socialYoutube: cleanUrl(data.profile.socialYoutube).slice(0, 400),
    socialLinkedin: cleanUrl(data.profile.socialLinkedin).slice(0, 400),
    socialFacebook: cleanUrl(data.profile.socialFacebook).slice(0, 400),
    socialPinterest: cleanUrl(data.profile.socialPinterest).slice(0, 400),
    ...m,
  });

  batch.set(doc(db, 'siteConfig', 'metrics'), {
    viewsValue: data.metrics.viewsValue.slice(0, 20),
    viewsLabel: data.metrics.viewsLabel.slice(0, 60),
    commercialsValue: data.metrics.commercialsValue.slice(0, 20),
    commercialsLabel: data.metrics.commercialsLabel.slice(0, 60),
    mediaValue: data.metrics.mediaValue.slice(0, 20),
    mediaLabel: data.metrics.mediaLabel.slice(0, 60),
    docsValue: data.metrics.docsValue.slice(0, 20),
    docsLabel: data.metrics.docsLabel.slice(0, 60),
    ...m,
  });

  data.processCards.forEach((c) => {
    batch.set(doc(db, 'processCards', sanitizeId(c.id)), {
      number: c.number.slice(0, 10) || '01',
      title: c.title.slice(0, 80) || 'Role',
      quote: c.quote.slice(0, 280),
      bullets: c.bullets.slice(0, 6).map((b) => b.slice(0, 160)),
      badge: c.badge.slice(0, 80),
      targetId: c.targetId.slice(0, 60),
      icon: c.icon,
      bgImage: cleanUrl(c.bgImage).slice(0, 600),
      featured: Boolean(c.featured),
      order: Math.max(0, Math.min(1000, Number(c.order) || 0)),
      ...m,
    });
  });

  data.organizations.forEach((o) => {
    batch.set(doc(db, 'organizations', sanitizeId(o.id)), {
      name: o.name.slice(0, 100) || 'Organization',
      sublabel: o.sublabel.slice(0, 100),
      monogram: o.monogram.slice(0, 6),
      logoUrl: cleanUrl(o.logoUrl).slice(0, 600),
      order: Math.max(0, Math.min(1000, Number(o.order) || 0)),
      ...m,
    });
  });

  data.scripts.forEach((s) => {
    batch.set(doc(db, 'scripts', sanitizeId(s.id)), {
      tag: s.tag.slice(0, 60),
      title: s.title.slice(0, 140) || 'Script',
      duration: s.duration.slice(0, 20),
      client: s.client.slice(0, 100),
      excerpt: s.excerpt.slice(0, 400),
      scenes: s.scenes.slice(0, 12),
      featured: Boolean(s.featured),
      order: Math.max(0, Math.min(1000, Number(s.order) || 0)),
      ...m,
    });
  });

  data.videos.forEach((v) => {
    batch.set(doc(db, 'portfolioVideos', sanitizeId(v.id)), {
      section: v.section,
      title: v.title.slice(0, 120) || 'Video',
      subtitle: v.subtitle.slice(0, 160),
      role: v.role.slice(0, 200),
      category: v.category.slice(0, 60),
      ratio: v.ratio,
      duration: v.duration.slice(0, 20),
      durationSec: Math.max(1, Math.min(7200, Number(v.durationSec) || 45)),
      image: cleanUrl(v.image ?? '').slice(0, 600),
      imageAlt: (v.imageAlt ?? v.title).slice(0, 200),
      videoUrl: cleanUrl(v.videoUrl ?? '').slice(0, 600),
      badgeText: (v.badgeText ?? '').slice(0, 60),
      description: v.description.slice(0, 600),
      order: Math.max(0, Math.min(1000, Number(v.order) || 0)),
      ...m,
    });
  });

  data.gallery.forEach((g) => {
    batch.set(doc(db, 'galleryItems', sanitizeId(g.id)), {
      title: g.title.slice(0, 120) || 'Frame',
      type: g.type,
      location: g.location.slice(0, 100),
      image: cleanUrl(g.image).slice(0, 600),
      imageAlt: g.imageAlt.slice(0, 200),
      note: g.note.slice(0, 320),
      order: Math.max(0, Math.min(1000, Number(g.order) || 0)),
      ...m,
    });
  });

  data.services.forEach((s) => {
    batch.set(doc(db, 'services', sanitizeId(s.id)), {
      title: s.title.slice(0, 100) || 'Service',
      desc: s.desc.slice(0, 240),
      icon: s.icon,
      featured: Boolean(s.featured),
      order: Math.max(0, Math.min(1000, Number(s.order) || 0)),
      ...m,
    });
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'batchSeed');
  }
}

export async function uploadImageAsset(file: File, folder: string): Promise<string> {
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const storageRef = ref(storage, `portfolio/${folder}/${Date.now()}_${safeName}`);
  await uploadBytes(storageRef, file, { contentType: file.type });
  return getDownloadURL(storageRef);
}
