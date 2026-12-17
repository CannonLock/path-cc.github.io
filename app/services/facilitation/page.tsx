import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Box, Button, Link, Typography } from '@mui/material';
import TocLayout, { type TocItem } from '@/components/TocLayout';
import { listingMetadata } from '@/utils/metadata';
import { SERVICES } from '../_data/services';
import FacilitatorList from './_components/FacilitatorList';

const service = SERVICES.find((s) => s.href === '/services/facilitation/')!;

export const metadata: Metadata = listingMetadata(service.title, service.excerpt, service.href);

const TOC: TocItem[] = [
  { name: 'What We Do' },
  { name: 'Regular Activities' },
  { name: 'Training' },
  { name: 'Other Events' },
  { name: 'Our Philosophy' },
];

function ActionButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Box sx={{ my: 2 }}>
      <Button variant='outlined' href={href}>
        {children}
      </Button>
    </Box>
  );
}

function P({ children }: { children: ReactNode }) {
  return <Typography sx={{ lineHeight: 1.7, mb: 2 }}>{children}</Typography>;
}

function H2({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <Typography id={id} variant='h4' component='h2' sx={{ mt: 6, mb: 2 }}>
      {children}
    </Typography>
  );
}

function H3({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <Typography id={id} variant='h5' component='h3' sx={{ mt: 5, mb: 1.5 }}>
      {children}
    </Typography>
  );
}

export default function FacilitationPage() {
  return (
    <TocLayout title={service.title} toc={TOC}>
      <Typography sx={{ fontSize: '1.125rem', lineHeight: 1.7, mb: 5 }}>{service.excerpt}</Typography>

      <FacilitatorList />

      <H2 id='what-we-do'>What We Do</H2>
      <P>
        To help researchers effectively utilize computing resources, our Research Computing Facilitators (RCFs) not
        only guide the implementation of computational work on PATh-supported compute capacity, but can also point
        researchers to other national services related to research computing and data needs.
      </P>
      <ActionButton href='/contact/'>Talk to Us</ActionButton>
      <ActionButton href='#our-philosophy'>Learn More about Our Approach</ActionButton>

      <H3 id='regular-activities'>Regular Activities</H3>
      <P>
        We are available to answer questions via an email &ldquo;ticket&rdquo; system. We aim to provide a first
        response (although not necessarily a solution!) within 1-2 business days.
      </P>
      <ActionButton href='mailto:support@path-cc.io'>Email Us</ActionButton>
      <P>In addition to email, we host drop-in &ldquo;office hours&rdquo; online twice a week.</P>
      <Box component='ul' sx={{ pl: 3, mb: 2, lineHeight: 1.7 }}>
        <li>
          <b>Tuesday</b>
          <ul>
            <li>4 - 5:30pm ET / 1 - 2:30pm PT</li>
          </ul>
        </li>
        <li>
          <b>Thursday</b>
          <ul>
            <li>11:30am - 1pm ET / 8:30 - 10am PT</li>
          </ul>
        </li>
      </Box>
      <P>No appointment is needed, just show up during the available times! Contact us for the zoom link.</P>
      <P>All of these details are also on our Get Help page.</P>
      <ActionButton href='https://portal.osg-htc.org/documentation/support_and_training/support/getting-help-from-RCFs/'>
        Get Help
      </ActionButton>

      <H3 id='training'>Training</H3>
      <P>
        The Facilitation Team offers monthly training sessions for the HTC community. Upcoming training events are
        announced via the OSPool users email list and are listed on our monthly training page. The Team also organizes
        and hosts an annual in-person summer school, the OSG School.
      </P>
      <ActionButton href='https://portal.osg-htc.org/documentation/support_and_training/training/osgusertraining/'>
        Monthly Training
      </ActionButton>
      <ActionButton href='https://osg-htc.org/community/school.html'>Annual OSG School</ActionButton>

      <H3 id='other-events'>Other Events</H3>
      <P>
        Are you hosting an event where the audience might benefit from our services? We are happy to give guest
        presentations or trainings for your organization or event. Let us know at support@osg-htc.org
      </P>

      <H2 id='our-philosophy'>Our Philosophy</H2>
      <P>
        Drawing upon the principles of Research Computing Facilitation (RCF) pioneered by UW-Madison&rsquo;s Center for
        High Throughput Computing, the Facilitation Services team work to expand the impact of dHTC and dHTC
        Facilitation across various PATh stakeholders, including researchers, multi-institutional collaborations, and
        the campuses and organizations that support them. These principles include:
      </P>
      <Box component='ul' sx={{ pl: 3, mb: 2, lineHeight: 1.7 }}>
        <li>proactive engagement</li>
        <li>personalized guidance</li>
        <li>technology agnosticism</li>
        <li>
          &lsquo;teach-to-fish&rsquo; documentation and training methodologies (empowering participants to realize
          dHTC impacts for themselves)
        </li>
        <li>prioritization of &ldquo;research performance&rdquo; over computing performance, and</li>
        <li>advocacy for user-centric improvements to relevant technologies.</li>
      </Box>
      <P>
        PATh Research Computing Facilitators apply these principles to the practice of dHTC Facilitation for
        researchers, research groups, and multi-institutional collaborations leveraging the dHTC environment of the OSG
        via access services like the <Link href='https://portal.osg-htc.org'>OSG Portal</Link> (available to
        researchers affiliated with any US-based academic, government, or non-profit organization). For example, all
        new users of the OSG-Operated Access Points first meet with a Facilitator to collaborate on an efficient
        on-ramp plan and anticipated impact, with accessible ongoing support.
      </P>

      <H3>Facilitation for Campuses</H3>
      <P>
        Leveraging the same principles and a history of experience with researchers, the RCF team also facilitates the
        navigation of PATh services for staff at campuses (including NSF CC* awardees) and other organizations looking
        to enhance their dHTC capabilities, whether by growing local dHTC capacity and support, or by connecting local
        resources and end-users into the OSG. As part of the services for campuses, the RCF team also leverages its own
        experience in dHTC for end-users to offer dHTC Facilitation training via shadowing, workshops, and ongoing
        support channels.
      </P>

      <H3>Taking dHTC Impact Farther</H3>
      <P>
        As an ultimate principle of Research Computing Facilitation, insights from the facilitation of dHTC
        stakeholders are continually integrated across PATh areas to improve dHTC capabilities and services. These
        include improvements to strategies for Community Empowerment, where our RCFs also contribute significantly to
        the materials and execution of PATh&rsquo;s various outreach, education, and training programs. As part of the
        services for campuses, the RCF team leverages its own experience in dHTC for end-users to offer dHTC
        Facilitation training for personnel at campuses.
      </P>
    </TocLayout>
  );
}
