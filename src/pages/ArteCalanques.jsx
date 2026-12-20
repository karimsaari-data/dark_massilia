import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FADE_IN_UP, STAGGER_CONTAINER } from '../utils/constants';
import SEO from '../components/SEO';
import { SEO_PAGES } from '../utils/seo';
import YouTubeFacade from '../components/media/YouTubeFacade';
import Breadcrumb from '../components/Breadcrumb';

const IMG = '/images/arte-regards-calanques-paradis-contamine-';
const OPERATIONS = [
  { key: 'frioul', image: 'preparation-frioul' },
  { key: 'goudes', image: 'team-oxygen-goudes' },
];

const HUBLOT_STYLE = {
  overflow: 'hidden',
  borderRadius: '24px',
  border: '2px solid rgba(0,171,168,0.55)',
  boxShadow: '0 0 0 6px rgba(0,8,24,0.88), 0 0 0 8px rgba(0,171,168,0.35), 0 0 40px rgba(0,171,168,0.18), 0 0 80px rgba(0,120,180,0.10)',
};

const ArteCalanques = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen">
      <SEO {...SEO_PAGES['/calanques-paradis-contamine-documentaire-arte']} />

      {/* Breadcrumb */}
      <div className="container-custom pt-4">
        <Breadcrumb label={t('arteCalanques.breadcrumb')} />
      </div>

      {/* Hero — hublot vidéo */}
      <section
        className="container-custom"
        style={{ paddingTop: '1rem', paddingBottom: '2rem' }}
      >
        <motion.div initial="hidden" animate="visible" variants={STAGGER_CONTAINER}>
          <motion.div
            variants={{ hidden: { y: 20 }, visible: { y: 0, transition: { duration: 0.6, ease: 'easeOut' } } }}
            style={HUBLOT_STYLE}
          >
            {/* Vidéo plein-largeur dans le cadre */}
            <motion.div variants={FADE_IN_UP} className="max-h-[520px] overflow-hidden">
              <YouTubeFacade
                videoId="g_GDhY4Dh34"
                title="Les Calanques, un paradis contaminé — ARTE Regards"
                aspectClass="aspect-[16/8]"
              />
            </motion.div>
            {/* Header text */}
            <div className="p-8 md:p-10 pt-6" style={{ background: 'rgba(3, 10, 28, 0.93)', backdropFilter: 'blur(12px)' }}>
              <div className="mt-4 max-w-3xl">
                <motion.p variants={FADE_IN_UP} className="text-ocean-teal text-sm font-semibold uppercase tracking-widest mb-2">
                  ARTE Regards · 2026
                </motion.p>
                <motion.h1
                  variants={FADE_IN_UP}
                  className="text-3xl md:text-5xl font-bold text-white mb-3 leading-tight"
                >
                  {t('arteCalanques.hero_title')}
                </motion.h1>
                <motion.p variants={FADE_IN_UP} className="text-white/70 text-base md:text-lg max-w-2xl">
                  {t('arteCalanques.hero_subtitle')}
                </motion.p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      <div className="container-custom pb-12">

        {/* Résumé du reportage */}
        <motion.div initial="hidden" animate="visible" variants={STAGGER_CONTAINER} className="glass-strong rounded-3xl overflow-hidden mb-12">
          <motion.div variants={FADE_IN_UP} className="p-8 md:p-12">
            <p className="text-xs uppercase tracking-widest text-text-muted font-semibold mb-6">{t('arteCalanques.summary_title')}</p>
            <div className="space-y-6 text-text-secondary leading-relaxed border-l-2 border-white/10 pl-6">
              <p>{t('arteCalanques.summary')}</p>
            </div>
            <p className="text-xs text-text-muted italic mt-8">{t('arteCalanques.broadcast')}</p>
            <a href="https://www.arte.tv/fr/videos/129973-022-A/arte-regards/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-3 text-ocean-teal underline underline-offset-4">
              {t('arteCalanques.arte_cta')}
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </motion.div>
        </motion.div>

        {/* Les deux opérations de terrain */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={STAGGER_CONTAINER} className="mb-12">
          <motion.h2 variants={FADE_IN_UP} className="text-2xl md:text-3xl font-bold text-white mb-6">
            {t('arteCalanques.operations_title')}
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {OPERATIONS.map(({ key, image }) => (
              <motion.article key={key} variants={FADE_IN_UP} className="glass-strong rounded-3xl overflow-hidden">
                <img
                  src={`${IMG}${image}.webp`}
                  srcSet={`${IMG}${image}_800w.webp 800w, ${IMG}${image}.webp 1440w`}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  alt={t(`arteCalanques.${key}_alt`)}
                  className="w-full aspect-video object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="p-8">
                  <h3 className="text-xl font-bold text-white mb-3">{t(`arteCalanques.${key}_title`)}</h3>
                  <p className="text-text-secondary leading-relaxed">{t(`arteCalanques.${key}_text`)}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>

        {/* Voir sur ARTE */}
        <div className="text-center">
          <a href="https://www.arte.tv/fr/videos/129973-022-A/arte-regards/" target="_blank" rel="noopener noreferrer" className="btn inline-flex items-center gap-3 group hover:scale-105 transition-all duration-300">
            <span>{t('arteCalanques.arte_cta')}</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Bloc éditorial + photo */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={STAGGER_CONTAINER} className="mt-12 mb-12">
          <motion.div variants={FADE_IN_UP} className="glass-strong rounded-3xl overflow-hidden flex flex-col lg:flex-row">
            <div className="p-8 md:p-12 lg:flex-1 flex flex-col justify-center">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">{t('arteCalanques.editorial_title')}</h2>
              <div className="space-y-4 text-text-secondary leading-[1.8] text-lg">
                <p>{t('arteCalanques.editorial_p1')}</p>
                <p>{t('arteCalanques.editorial_p2')}</p>
              </div>
            </div>
            <div className="lg:w-[42%] flex-shrink-0 min-h-[300px] overflow-hidden">
              <img src={`${IMG}karim-saari.webp`} alt={t('arteCalanques.img_alt')} className="w-full h-full object-cover object-top" loading="lazy" width="946" height="1006" />
            </div>
          </motion.div>
        </motion.div>

        {/* CTAs */}
        <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/depollution-marine" className="btn-primary inline-flex items-center gap-2">
            <span>{t('arte.cta_missions')}</span>
            <ArrowLeft className="w-4 h-4 rotate-180" aria-hidden="true" />
          </Link>
          <Link to="/sauver-marseille-documentaire-arte" className="btn-secondary inline-flex items-center gap-2">
            <span>{t('arteCalanques.cta_previous')}</span>
            <ArrowLeft className="w-4 h-4 rotate-180" aria-hidden="true" />
          </Link>
          <Link to="/presse" className="btn-secondary inline-flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{t('arte.cta_back_medias')}</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ArteCalanques;
