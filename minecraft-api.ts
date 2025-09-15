export interface BankTransaction {
  id: string;
  from: string;
  to: string;
  amount: number;
  timestamp: Date;
  description?: string;
}

export interface PlayerBalance {
  player: string;
  balance: number;
}

export const bankAPI = {
  getBalance: async (player: string): Promise<number> => {
    console.log(`Getting balance for ${player}`);
    return 1000;
  },

  transfer: async (from: string, to: string, amount: number, description?: string): Promise<boolean> => {
    console.log(`Transfer ${amount} from ${from} to ${to}: ${description}`);
    return true;
  },

  getTransactions: async (player: string): Promise<BankTransaction[]> => {
    return [
      {
        id: '1',
        from: 'Player123',
        to: 'Player456',
        amount: 100,
        timestamp: new Date(),
        description: 'Test transaction'
      },
      {
        id: '2',
        from: 'Player456',
        to: 'Player123',
        amount: 50,
        timestamp: new Date(Date.now() - 86400000),
        description: 'Refund'
      }
    ];
  },

  getTopPlayers: async (limit: number = 10): Promise<PlayerBalance[]> => {
    return [
      { player: 'RichPlayer1', balance: 10000 },
      { player: 'RichPlayer2', balance: 8000 },
      { player: 'Player123', balance: 5000 }
    ].slice(0, limit);
  }
};