export type SkillCategoryId = 'languages' | 'backend' | 'devops' | 'testing' | 'systems' | 'tools'

export interface SkillCategory {
  id: SkillCategoryId
  items: string[]
}

/** Nombres de tecnologías: son nombres propios, no se traducen entre ES/EN. */
export const skillCategories: SkillCategory[] = [
  { id: 'languages', items: ['Java', 'JavaScript', 'Go', 'C', 'Haskell', 'Prolog', 'Wollok'] },
  {
    id: 'backend',
    items: [
      'Spring Boot',
      'JPA / Hibernate',
      'REST',
      'PostgreSQL',
      'Flyway',
      'RabbitMQ',
      'Node.js',
      'MongoDB',
    ],
  },
  {
    id: 'devops',
    items: ['Docker', 'Docker Compose', 'Prometheus', 'Grafana', 'Loki', 'Zipkin'],
  },
  { id: 'testing', items: ['JUnit 5', 'Mockito', 'AssertJ', 'Postman', 'Valgrind'] },
  { id: 'systems', items: ['Linux', 'pthreads', 'Sockets TCP', 'Make'] },
  {
    id: 'tools',
    items: [
      'Git',
      'GitHub',
      'Maven',
      'Swagger / OpenAPI',
      'PlantUML',
      'IntelliJ IDEA',
      'Visual Studio Code',
    ],
  },
]
