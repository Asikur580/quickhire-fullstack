<?php

namespace Database\Seeders;

use App\Models\Job;
use Illuminate\Database\Seeder;

class JobSeeder extends Seeder
{
    public function run(): void
    {
        $jobs = [
            [
                'title'            => 'Senior UI/UX Designer',
                'company'          => 'Dropbox',
                'company_color'    => '#0061FF',
                'location'         => 'San Francisco, US',
                'category'         => 'Design',
                'type'             => 'Full Time',
                'salary'           => '$95k - $130k',
                'is_featured'      => true,
                'description'      => 'We are looking for a talented Senior UI/UX Designer to join our product design team. You will be responsible for creating beautiful, intuitive user interfaces that delight millions of users worldwide. You\'ll collaborate closely with product managers and engineers to ship world-class experiences.',
                'responsibilities' => [
                    'Lead design projects from concept to launch, collaborating with cross-functional teams',
                    'Create wireframes, prototypes, and high-fidelity mockups for web and mobile products',
                    'Conduct user research and usability testing to validate design decisions',
                    'Establish and maintain design systems and component libraries',
                    'Mentor junior designers and provide constructive feedback',
                ],
                'requirements'     => [
                    '5+ years of experience in UI/UX design',
                    'Strong portfolio demonstrating end-to-end design work',
                    'Proficiency in Figma, Sketch, and prototyping tools',
                    'Experience with design systems and component libraries',
                    'Excellent communication and collaboration skills',
                ],
                'nice_to_have'     => [
                    'Experience with motion design and micro-interactions',
                    'Familiarity with front-end development (HTML/CSS)',
                ],
            ],
            [
                'title'            => 'Email Marketing Manager',
                'company'          => 'Revolut',
                'company_color'    => '#191C1F',
                'location'         => 'Madrid, Spain',
                'category'         => 'Marketing',
                'type'             => 'Full Time',
                'salary'           => '$70k - $95k',
                'is_featured'      => true,
                'description'      => 'Revolut is looking for an Email Marketing Manager to drive our email strategy across multiple markets. You\'ll own our email channel, developing campaigns that engage and convert millions of customers globally.',
                'responsibilities' => [
                    'Develop and execute email marketing strategies aligned with business objectives',
                    'Create segmentation strategies to deliver personalized content at scale',
                    'Manage A/B testing programs to continuously optimize performance',
                    'Analyze campaign performance and provide actionable insights',
                ],
                'requirements'     => [
                    '3+ years of email marketing experience',
                    'Experience with enterprise email platforms (Iterable, Klaviyo, Braze)',
                    'Strong analytical skills and data-driven mindset',
                    'Excellent copywriting skills',
                ],
                'nice_to_have'     => ['Experience in fintech or high-growth startups'],
            ],
            [
                'title'            => 'Full Stack Engineer',
                'company'          => 'Canva',
                'company_color'    => '#00C4CC',
                'location'         => 'Remote',
                'category'         => 'Engineering',
                'type'             => 'Full Time',
                'salary'           => '$120k - $160k',
                'is_featured'      => true,
                'description'      => 'Canva is seeking a talented Full Stack Engineer to help build the next generation of our design platform. You\'ll work on features used by over 150 million people worldwide, solving complex technical challenges at scale.',
                'responsibilities' => [
                    'Design and build scalable features across our web and API stack',
                    'Collaborate with product managers and designers to deliver high-impact projects',
                    'Write clean, well-tested code with a focus on performance',
                    'Participate in code reviews and contribute to technical direction',
                ],
                'requirements'     => [
                    '4+ years of full stack development experience',
                    'Strong proficiency in TypeScript/JavaScript',
                    'Experience with React and Node.js',
                    'Familiarity with cloud platforms (AWS/GCP/Azure)',
                    'Experience with SQL and NoSQL databases',
                ],
            ],
            [
                'title'            => 'Brand Designer',
                'company'          => 'Twitter',
                'company_color'    => '#1DA1F2',
                'location'         => 'San Diego, US',
                'category'         => 'Design',
                'type'             => 'Full Time',
                'salary'           => '$85k - $115k',
                'is_featured'      => true,
                'description'      => 'Twitter is searching for a Brand Designer to shape the visual identity of one of the world\'s most iconic platforms. You\'ll create compelling brand expressions across digital and physical touchpoints.',
                'responsibilities' => [
                    'Create brand assets across digital, print, and environmental media',
                    'Maintain and evolve the visual identity system',
                    'Design campaign materials for product launches and marketing initiatives',
                ],
                'requirements'     => [
                    '3+ years of brand or graphic design experience',
                    'Strong portfolio demonstrating brand identity work',
                    'Expert-level proficiency in Adobe Creative Suite and Figma',
                ],
            ],
            [
                'title'            => 'Data Analyst',
                'company'          => 'GoDaddy',
                'company_color'    => '#00A4A6',
                'location'         => 'Marseille, France',
                'category'         => 'Technology',
                'type'             => 'Full Time',
                'salary'           => '$75k - $100k',
                'is_featured'      => true,
                'description'      => 'GoDaddy is looking for a Data Analyst to help us understand customer behavior and drive data-informed decisions. You\'ll work with large datasets to uncover insights that shape our product and marketing strategies.',
                'responsibilities' => [
                    'Analyze large datasets to identify trends and patterns',
                    'Build dashboards and reports to communicate insights to stakeholders',
                    'Develop and maintain data pipelines and ETL processes',
                ],
                'requirements'     => [
                    '2+ years of data analysis experience',
                    'Strong SQL skills',
                    'Experience with BI tools (Tableau, Looker, Power BI)',
                    'Python or R proficiency',
                ],
            ],
            [
                'title'            => 'Product Manager',
                'company'          => 'Glassdoor',
                'company_color'    => '#0CAA41',
                'location'         => 'Manchester, UK',
                'category'         => 'Business',
                'type'             => 'Full Time',
                'salary'           => '$100k - $140k',
                'description'      => 'Glassdoor is hiring a Product Manager to lead the development of new features that help job seekers find their perfect role. You\'ll work at the intersection of user needs, business goals, and technical constraints.',
                'responsibilities' => [
                    'Define product vision, strategy, and roadmap for your area',
                    'Work with engineering and design to deliver high-quality features',
                    'Gather and synthesize user feedback and data',
                    'Write clear product requirements and user stories',
                ],
                'requirements'     => [
                    '3+ years of product management experience',
                    'Strong analytical and problem-solving skills',
                    'Data-driven decision making approach',
                    'Excellent written and verbal communication',
                ],
            ],
            [
                'title'            => 'Lead Engineer',
                'company'          => 'Canva',
                'company_color'    => '#00C4CC',
                'location'         => 'Ontario, Canada',
                'category'         => 'Engineering',
                'type'             => 'Full Time',
                'salary'           => '$140k - $185k',
                'is_featured'      => true,
                'description'      => 'Canva is looking for a Lead Engineer to guide a team of talented engineers building core platform features. You\'ll combine hands-on coding with technical leadership to drive the team\'s success.',
                'responsibilities' => [
                    'Lead a team of 5-8 engineers, providing technical guidance and mentorship',
                    'Architect and implement complex technical solutions',
                    'Drive technical strategy and contribute to engineering-wide initiatives',
                    'Ensure high code quality through reviews and standards',
                ],
                'requirements'     => [
                    '7+ years of software engineering experience',
                    '2+ years of engineering leadership experience',
                    'Strong full-stack technical skills',
                    'Experience with distributed systems at scale',
                ],
            ],
            [
                'title'            => 'HR Business Partner',
                'company'          => 'Packer',
                'company_color'    => '#E8572A',
                'location'         => 'Lucern, Switzerland',
                'category'         => 'Human Resource',
                'type'             => 'Full Time',
                'salary'           => '$75k - $95k',
                'description'      => 'Packer is seeking an HR Business Partner to support our growing team. You\'ll work closely with leadership to drive talent strategies that attract, develop, and retain top talent.',
                'responsibilities' => [
                    'Partner with business leaders to drive people strategy',
                    'Lead talent acquisition efforts for key roles',
                    'Manage employee relations and performance processes',
                    'Drive HR programs including compensation reviews and engagement surveys',
                ],
                'requirements'     => [
                    '4+ years of HR business partner experience',
                    'Strong knowledge of employment law',
                    'Excellent interpersonal and coaching skills',
                ],
            ],
            [
                'title'            => 'Sales Development Representative',
                'company'          => 'HubSpot',
                'company_color'    => '#FF7A59',
                'location'         => 'New York, US',
                'category'         => 'Sales',
                'type'             => 'Full Time',
                'salary'           => '$55k - $75k',
                'description'      => 'HubSpot is hiring an SDR to join our fast-growing sales team. You\'ll identify and qualify new business opportunities, setting the foundation for our sales pipeline.',
                'responsibilities' => [
                    'Prospect and qualify new business opportunities via outbound outreach',
                    'Conduct discovery calls to understand prospect needs',
                    'Maintain accurate records in Salesforce CRM',
                    'Meet and exceed monthly quota targets',
                ],
                'requirements'     => [
                    '1+ years of sales or customer-facing experience',
                    'Excellent communication and persuasion skills',
                    'Self-motivated with strong work ethic',
                ],
            ],
            [
                'title'            => 'Financial Analyst',
                'company'          => 'Stripe',
                'company_color'    => '#6772E5',
                'location'         => 'San Francisco, US',
                'category'         => 'Finance',
                'type'             => 'Full Time',
                'salary'           => '$90k - $120k',
                'description'      => 'Stripe is looking for a Financial Analyst to join our FP&A team. You\'ll support strategic decision-making by building financial models and delivering actionable insights.',
                'responsibilities' => [
                    'Build and maintain financial models for business planning',
                    'Prepare monthly financial reports for leadership',
                    'Conduct variance analysis and identify key business drivers',
                    'Support annual budgeting and quarterly forecasting processes',
                ],
                'requirements'     => [
                    '2+ years of financial analysis experience',
                    'Advanced Excel/Google Sheets skills',
                    'Experience with financial modeling',
                    'CPA or CFA a plus',
                ],
            ],
            [
                'title'            => 'Social Media Manager',
                'company'          => 'Nomad',
                'company_color'    => '#8B5CF6',
                'location'         => 'Paris, France',
                'category'         => 'Marketing',
                'type'             => 'Full Time',
                'salary'           => '$60k - $80k',
                'description'      => 'Nomad is hiring a Social Media Manager to grow and engage our community across all social platforms. You\'ll develop creative content strategies that inspire remote workers around the world.',
                'responsibilities' => [
                    'Manage and grow Nomad\'s presence across Instagram, Twitter, LinkedIn, and TikTok',
                    'Develop content calendars and oversee content creation',
                    'Analyze social performance and optimize strategy',
                ],
                'requirements'     => [
                    '2+ years social media management experience',
                    'Deep understanding of social media platforms and trends',
                    'Strong copywriting and content creation skills',
                ],
            ],
            [
                'title'            => 'DevOps Engineer',
                'company'          => 'Vercel',
                'company_color'    => '#000000',
                'location'         => 'Remote',
                'category'         => 'Engineering',
                'type'             => 'Contract',
                'salary'           => '$110k - $145k',
                'description'      => 'Vercel is seeking a DevOps Engineer to help scale our global edge infrastructure. You\'ll work on systems that serve millions of developers worldwide, ensuring reliability, performance, and security.',
                'responsibilities' => [
                    'Design and maintain CI/CD pipelines and infrastructure as code',
                    'Monitor system health and respond to incidents',
                    'Optimize infrastructure costs without sacrificing performance',
                    'Collaborate with engineering teams on release processes',
                ],
                'requirements'     => [
                    '3+ years of DevOps or platform engineering experience',
                    'Strong knowledge of Kubernetes and Docker',
                    'Experience with AWS, GCP, or Azure',
                    'Proficiency in scripting (Bash, Python, or Go)',
                ],
            ],
        ];

        foreach ($jobs as $jobData) {
            Job::create($jobData);
        }

        $this->command->info('✅ Seeded ' . count($jobs) . ' job listings.');
    }
}
