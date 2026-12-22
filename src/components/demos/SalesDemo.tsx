import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../i18n/useLanguage';

const TECHNOLOGIES = ['Tableau', 'SQL', 'Python', 'Data Visualization'];

const SalesDemo = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <div className="min-h-screen pt-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <button
          onClick={() => navigate('/')}
          className="flex items-center text-ink-link hover:text-ink-bright transition-colors mb-8"
        >
          <ArrowLeft size={20} className="mr-2" />
          {t.salesDemo.back}
        </button>

        <div className="bg-surface rounded-lg p-6 shadow-xl">
          <h1 className="text-3xl font-bold text-ink-bright mb-6">{t.salesDemo.title}</h1>
          
          <div className="aspect-video w-full bg-raised rounded-lg overflow-hidden mb-8">
            {/* Placeholder until a real dashboard is published to embed here */}
            <div className="w-full h-full flex items-center justify-center text-center p-6 text-ink-muted">
              {t.salesDemo.placeholder}
            </div>
          </div>

          <div className="space-y-6 text-ink">
            <div>
              <h2 className="text-xl font-semibold text-ink-bright mb-2">{t.salesDemo.overviewTitle}</h2>
              <p>{t.salesDemo.overview}</p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-ink-bright mb-2">{t.salesDemo.featuresTitle}</h2>
              <ul className="list-disc list-inside space-y-2">
                {t.salesDemo.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-ink-bright mb-2">{t.salesDemo.technologiesTitle}</h2>
              <div className="flex flex-wrap gap-2">
                {TECHNOLOGIES.map((technology) => (
                  <span key={technology} className="px-3 py-1 bg-patroclus-bark/50 text-ink-warm rounded-full text-sm">
                    {technology}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesDemo;