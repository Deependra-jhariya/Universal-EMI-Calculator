export type LoanType =
  | 'home'
  | 'personal'
  | 'car'
  | 'bike'
  | 'education'
  | 'business'
  | 'mortgage'
  | 'lap'
  | 'credit-card'
  | 'gold'
  | 'green-energy'
  | 'farmer'
  | 'bnpl'
  | 'microfinance'
  | 'islamic';

export type InterestType = 'reducing' | 'flat' | 'interest-only' | 'balloon' | 'lease' | 'murabaha' | 'ijara';

export interface LoanInput {
  principal: number;
  annualInterestRate: number;
  tenureMonths: number;
  loanType: LoanType;
  interestType: InterestType;
  downPayment?: number;
  processingFee?: number;
  balloonAmount?: number;
  residualValue?: number;
  profitMarkup?: number;
}

export interface EMIResult {
  emi: number;
  totalInterest: number;
  totalPayable: number;
  effectivePrincipal: number;
  schedule: ScheduleEntry[];
}

export interface ScheduleEntry {
  month: number;
  emi: number;
  principal: number;
  interest: number;
  balance: number;
}
