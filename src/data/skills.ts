import type { Localized } from '../i18n/lang';

export type Proficiency = 'Expert' | 'Advanced' | 'Intermediate' | 'Beginner';

export type Skill = {
  name: string;
  proficiency: Proficiency;
  logo: string;
};

export type SkillCategory = {
  title: Localized;
  skills: Skill[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: { en: 'Tools & Platforms', pt: 'Ferramentas & Plataformas' },
    skills: [
      { name: 'AWS', proficiency: 'Expert', logo: '/assets/amazon_aws-icon.svg' },
      { name: 'dbt', proficiency: 'Expert', logo: '/assets/dbt-icon.svg' },
      { name: 'Terraform', proficiency: 'Advanced', logo: '/assets/terraform-icon.svg' },
      { name: 'Git', proficiency: 'Intermediate', logo: '/assets/git-scm-icon.svg' },
    ],
  },
  {
    title: { en: 'Programming & Databases', pt: 'Programação & Bancos de Dados' },
    skills: [
      { name: 'SQL / PostgreSQL', proficiency: 'Expert', logo: '/assets/postgresql-icon.svg' },
      { name: 'Python', proficiency: 'Advanced', logo: '/assets/python-icon.svg' },
      { name: 'MongoDB', proficiency: 'Intermediate', logo: '/assets/mongodb-icon.svg' },
      { name: 'Spark', proficiency: 'Beginner', logo: '/assets/apache_spark-icon.svg' },
    ],
  },
  {
    title: { en: 'Analytics & BI', pt: 'Analytics & BI' },
    skills: [
      { name: 'Metabase', proficiency: 'Expert', logo: '/assets/metabase-icon.svg' },
      { name: 'HubSpot', proficiency: 'Expert', logo: '/assets/hubspot-icon.svg' },
      { name: 'Power BI', proficiency: 'Advanced', logo: '/assets/power-bi-icon.svg' },
      { name: 'Superset', proficiency: 'Intermediate', logo: '/assets/apache-superset-icon.svg' },
      { name: 'Looker', proficiency: 'Beginner', logo: '/assets/looker-icon.svg' },
    ],
  },
];
