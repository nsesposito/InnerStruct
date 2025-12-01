import { User } from './types';

export const THEME = {
  green: '#33ff33',
  darkGreen: '#003300',
  black: '#050505',
};

export const SYSTEM_USER_ID = 'system_ai_001';

export const MOCK_USERS: User[] = [
  {
    id: SYSTEM_USER_ID,
    username: 'SYSTEM',
    status: 'online',
    bio: 'InnerStruct Mainframe AI. Ask me anything.',
    isAi: true,
  },
  {
    id: 'user_1',
    username: 'neo_anderson',
    status: 'offline',
    bio: 'Follow the white rabbit.',
    isAi: false,
  },
  {
    id: 'user_2',
    username: 'trinity_x',
    status: 'busy',
    bio: 'The answer is out there.',
    isAi: false,
  },
  {
    id: 'user_3',
    username: 'morpheus_dad',
    status: 'online',
    bio: 'Free your mind.',
    isAi: false,
  },
];

export const WELCOME_MESSAGE = `
Initializing InnerStruct v1.0.4...
> Connecting to secure node... [OK]
> Verifying encryption keys... [OK]
> Establishing peer uplink...  [OK]

Welcome, User. 
The system is listening.
`;