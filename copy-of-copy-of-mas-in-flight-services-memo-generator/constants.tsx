
import React from 'react';
import { MemoData } from './types';

export const COLORS = {
  primary: '#003399', // MAS Blue
  secondary: '#E3001B', // MAS Red
  accent: '#FFC800', // Yellow
};

export const INITIAL_MEMO_DATA: MemoData = {
  logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Malaysia_Airlines_Logo.svg/512px-Malaysia_Airlines_Logo.svg.png',
  to: 'ALL CABIN CREW',
  from: 'SENIOR MANAGER CABIN CREW, IN-FLIGHT SERVICES',
  ref: 'FO-IFS-244-2025',
  date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' }).toUpperCase(),
  effective: '01 JANUARY 2026',
  validity: '31 MARCH 2026',
  category: 'COMPLIANCE',
  level: 'LOW',
  subject: '1st WAVE - MANDATORY BIANNUAL WEIGH-IN EXERCISE 2026',
  salutation: 'Dear Ladies and Gentlemen,',
  introText: 'The 1st Wave of the Biannual Weigh-In exercise will begin on 02 January 2026. Details are as follows:',
  sections: [
    {
      id: '1',
      type: 'text',
      content: 'The Biannual Weigh-In Exercise will take place effective 02 January till 31 March 2026. This exercise is part of the ongoing Grooming and Health initiative to ensure all crew members maintain the high standards required of the airline.'
    },
    {
      id: '2',
      type: 'text',
      content: 'Cabin Crew are required to present themselves for the weigh-in at the MH Crew Reporting Center (MHCC) during the following time slots. Failure to comply with this directive will result in administrative action as per the Cabin Crew Policy Manual (CCPM).'
    },
    {
      id: '3',
      type: 'table',
      tableData: [
        { days: 'Monday to Thursday\n(Excluding Public Holiday)', time: '0700 hours till 1300 hours\n1400 hours till 1800 hours\n1900 hours till 2200 hours' },
        { days: 'Friday\n(Excluding Public Holiday)', time: '0700 hours till 1300 hours\n1430 hours till 1800 hours\n1900 hours till 2200 hours' }
      ]
    }
  ],
  highlights: [
    {
      id: 'h1',
      title: 'Kindly be reminded of the following requirements:',
      content: 'A. Bring your Grooming card for weigh-in record updates.\nB. Timing: You may come in for the weigh-in either when reporting for duty or upon arrival back at base, provided it falls within the operating hours mentioned above.\nC. Attire: Crew must be in full uniform or appropriate grooming standard during the exercise.'
    }
  ],
  instructions: 'As above',
  manualIncorporation: 'Next CCPM revision',
  issuedBy: 'FAZLIN MOHAMMAD',
  issuedByTitle: 'for SENIOR MANAGER CABIN CREW\nIN-FLIGHT SERVICES'
};
