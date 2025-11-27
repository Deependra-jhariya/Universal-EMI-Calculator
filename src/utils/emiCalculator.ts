import { LoanInput, EMIResult, ScheduleEntry } from '../types/loan';

export function calculateEMI(input: LoanInput): EMIResult {
  const { principal, annualInterestRate, tenureMonths, interestType, downPayment = 0, balloonAmount = 0, residualValue = 0, profitMarkup = 0 } = input;

  const effectivePrincipal = principal - downPayment;
  const monthlyRate = annualInterestRate / 100 / 12;

  switch (interestType) {
    case 'reducing':
      return calculateReducingBalanceEMI(effectivePrincipal, monthlyRate, tenureMonths);

    case 'flat':
      return calculateFlatRateEMI(effectivePrincipal, annualInterestRate, tenureMonths);

    case 'interest-only':
      return calculateInterestOnlyEMI(effectivePrincipal, monthlyRate, tenureMonths);

    case 'balloon':
      return calculateBalloonPaymentEMI(effectivePrincipal, monthlyRate, tenureMonths, balloonAmount);

    case 'lease':
      return calculateLeaseEMI(effectivePrincipal, monthlyRate, tenureMonths, residualValue);

    case 'murabaha':
      return calculateMurabahaEMI(effectivePrincipal, profitMarkup, tenureMonths);

    case 'ijara':
      return calculateIjaraEMI(effectivePrincipal, profitMarkup, tenureMonths);

    default:
      return calculateReducingBalanceEMI(effectivePrincipal, monthlyRate, tenureMonths);
  }
}

function calculateReducingBalanceEMI(principal: number, monthlyRate: number, tenure: number): EMIResult {
  if (monthlyRate === 0) {
    const emi = principal / tenure;
    return generateFlatSchedule(principal, emi, tenure, 0);
  }

  const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, tenure)) / (Math.pow(1 + monthlyRate, tenure) - 1);

  const schedule: ScheduleEntry[] = [];
  let balance = principal;
  let totalInterest = 0;

  for (let month = 1; month <= tenure; month++) {
    const interestPayment = balance * monthlyRate;
    const principalPayment = emi - interestPayment;
    balance = Math.max(0, balance - principalPayment);
    totalInterest += interestPayment;

    schedule.push({
      month,
      emi: Math.round(emi * 100) / 100,
      principal: Math.round(principalPayment * 100) / 100,
      interest: Math.round(interestPayment * 100) / 100,
      balance: Math.round(balance * 100) / 100,
    });
  }

  return {
    emi: Math.round(emi * 100) / 100,
    totalInterest: Math.round(totalInterest * 100) / 100,
    totalPayable: Math.round((principal + totalInterest) * 100) / 100,
    effectivePrincipal: principal,
    schedule,
  };
}

function calculateFlatRateEMI(principal: number, annualRate: number, tenure: number): EMIResult {
  const totalInterest = (principal * annualRate * (tenure / 12)) / 100;
  const totalAmount = principal + totalInterest;
  const emi = totalAmount / tenure;

  const interestPerMonth = totalInterest / tenure;
  const principalPerMonth = principal / tenure;

  const schedule: ScheduleEntry[] = [];
  let balance = principal;

  for (let month = 1; month <= tenure; month++) {
    balance -= principalPerMonth;
    schedule.push({
      month,
      emi: Math.round(emi * 100) / 100,
      principal: Math.round(principalPerMonth * 100) / 100,
      interest: Math.round(interestPerMonth * 100) / 100,
      balance: Math.round(Math.max(0, balance) * 100) / 100,
    });
  }

  return {
    emi: Math.round(emi * 100) / 100,
    totalInterest: Math.round(totalInterest * 100) / 100,
    totalPayable: Math.round(totalAmount * 100) / 100,
    effectivePrincipal: principal,
    schedule,
  };
}

function calculateInterestOnlyEMI(principal: number, monthlyRate: number, tenure: number): EMIResult {
  const monthlyInterest = principal * monthlyRate;
  const totalInterest = monthlyInterest * (tenure - 1);

  const schedule: ScheduleEntry[] = [];

  for (let month = 1; month < tenure; month++) {
    schedule.push({
      month,
      emi: Math.round(monthlyInterest * 100) / 100,
      principal: 0,
      interest: Math.round(monthlyInterest * 100) / 100,
      balance: principal,
    });
  }

  schedule.push({
    month: tenure,
    emi: Math.round((principal + monthlyInterest) * 100) / 100,
    principal: principal,
    interest: Math.round(monthlyInterest * 100) / 100,
    balance: 0,
  });

  return {
    emi: Math.round(monthlyInterest * 100) / 100,
    totalInterest: Math.round(totalInterest * 100) / 100,
    totalPayable: Math.round((principal + totalInterest) * 100) / 100,
    effectivePrincipal: principal,
    schedule,
  };
}

function calculateBalloonPaymentEMI(principal: number, monthlyRate: number, tenure: number, balloonAmount: number): EMIResult {
  const loanAmountForEMI = principal - balloonAmount;

  if (monthlyRate === 0) {
    const emi = loanAmountForEMI / (tenure - 1);
    return generateBalloonSchedule(loanAmountForEMI, emi, tenure, 0, balloonAmount);
  }

  const emi = (loanAmountForEMI * monthlyRate * Math.pow(1 + monthlyRate, tenure - 1)) / (Math.pow(1 + monthlyRate, tenure - 1) - 1);

  const schedule: ScheduleEntry[] = [];
  let balance = principal;
  let totalInterest = 0;

  for (let month = 1; month < tenure; month++) {
    const interestPayment = balance * monthlyRate;
    const principalPayment = emi - interestPayment;
    balance -= principalPayment;
    totalInterest += interestPayment;

    schedule.push({
      month,
      emi: Math.round(emi * 100) / 100,
      principal: Math.round(principalPayment * 100) / 100,
      interest: Math.round(interestPayment * 100) / 100,
      balance: Math.round(balance * 100) / 100,
    });
  }

  const finalInterest = balance * monthlyRate;
  totalInterest += finalInterest;

  schedule.push({
    month: tenure,
    emi: Math.round((balance + finalInterest) * 100) / 100,
    principal: Math.round(balance * 100) / 100,
    interest: Math.round(finalInterest * 100) / 100,
    balance: 0,
  });

  return {
    emi: Math.round(emi * 100) / 100,
    totalInterest: Math.round(totalInterest * 100) / 100,
    totalPayable: Math.round((principal + totalInterest) * 100) / 100,
    effectivePrincipal: principal,
    schedule,
  };
}

function calculateLeaseEMI(principal: number, monthlyRate: number, tenure: number, residualValue: number): EMIResult {
  const depreciation = principal - residualValue;

  if (monthlyRate === 0) {
    const emi = depreciation / tenure;
    return generateFlatSchedule(depreciation, emi, tenure, 0);
  }

  const emi = (depreciation * monthlyRate * Math.pow(1 + monthlyRate, tenure)) / (Math.pow(1 + monthlyRate, tenure) - 1);

  const schedule: ScheduleEntry[] = [];
  let balance = depreciation;
  let totalInterest = 0;

  for (let month = 1; month <= tenure; month++) {
    const interestPayment = balance * monthlyRate;
    const principalPayment = emi - interestPayment;
    balance -= principalPayment;
    totalInterest += interestPayment;

    schedule.push({
      month,
      emi: Math.round(emi * 100) / 100,
      principal: Math.round(principalPayment * 100) / 100,
      interest: Math.round(interestPayment * 100) / 100,
      balance: Math.round(Math.max(0, balance) * 100) / 100,
    });
  }

  return {
    emi: Math.round(emi * 100) / 100,
    totalInterest: Math.round(totalInterest * 100) / 100,
    totalPayable: Math.round((depreciation + totalInterest) * 100) / 100,
    effectivePrincipal: depreciation,
    schedule,
  };
}

function calculateMurabahaEMI(principal: number, profitMarkup: number, tenure: number): EMIResult {
  const totalProfit = (principal * profitMarkup) / 100;
  const totalAmount = principal + totalProfit;
  const emi = totalAmount / tenure;

  const profitPerMonth = totalProfit / tenure;
  const principalPerMonth = principal / tenure;

  const schedule: ScheduleEntry[] = [];
  let balance = principal;

  for (let month = 1; month <= tenure; month++) {
    balance -= principalPerMonth;
    schedule.push({
      month,
      emi: Math.round(emi * 100) / 100,
      principal: Math.round(principalPerMonth * 100) / 100,
      interest: Math.round(profitPerMonth * 100) / 100,
      balance: Math.round(Math.max(0, balance) * 100) / 100,
    });
  }

  return {
    emi: Math.round(emi * 100) / 100,
    totalInterest: Math.round(totalProfit * 100) / 100,
    totalPayable: Math.round(totalAmount * 100) / 100,
    effectivePrincipal: principal,
    schedule,
  };
}

function calculateIjaraEMI(principal: number, profitRate: number, tenure: number): EMIResult {
  const monthlyRent = (principal * profitRate) / 100 / 12;
  const totalRent = monthlyRent * tenure;

  const schedule: ScheduleEntry[] = [];
  const principalPerMonth = principal / tenure;
  let balance = principal;

  for (let month = 1; month <= tenure; month++) {
    balance -= principalPerMonth;
    schedule.push({
      month,
      emi: Math.round(monthlyRent * 100) / 100,
      principal: Math.round(principalPerMonth * 100) / 100,
      interest: Math.round((monthlyRent - principalPerMonth) * 100) / 100,
      balance: Math.round(Math.max(0, balance) * 100) / 100,
    });
  }

  return {
    emi: Math.round(monthlyRent * 100) / 100,
    totalInterest: Math.round((totalRent - principal) * 100) / 100,
    totalPayable: Math.round(totalRent * 100) / 100,
    effectivePrincipal: principal,
    schedule,
  };
}

function generateFlatSchedule(principal: number, emi: number, tenure: number, monthlyInterest: number): EMIResult {
  const schedule: ScheduleEntry[] = [];
  const principalPerMonth = principal / tenure;
  let balance = principal;
  let totalInterest = 0;

  for (let month = 1; month <= tenure; month++) {
    balance -= principalPerMonth;
    totalInterest += monthlyInterest;

    schedule.push({
      month,
      emi: Math.round(emi * 100) / 100,
      principal: Math.round(principalPerMonth * 100) / 100,
      interest: Math.round(monthlyInterest * 100) / 100,
      balance: Math.round(Math.max(0, balance) * 100) / 100,
    });
  }

  return {
    emi: Math.round(emi * 100) / 100,
    totalInterest: Math.round(totalInterest * 100) / 100,
    totalPayable: Math.round((principal + totalInterest) * 100) / 100,
    effectivePrincipal: principal,
    schedule,
  };
}

function generateBalloonSchedule(principal: number, emi: number, tenure: number, monthlyInterest: number, balloonAmount: number): EMIResult {
  const schedule: ScheduleEntry[] = [];
  const principalPerMonth = (principal - balloonAmount) / (tenure - 1);
  let balance = principal;
  let totalInterest = 0;

  for (let month = 1; month < tenure; month++) {
    balance -= principalPerMonth;
    totalInterest += monthlyInterest;

    schedule.push({
      month,
      emi: Math.round(emi * 100) / 100,
      principal: Math.round(principalPerMonth * 100) / 100,
      interest: Math.round(monthlyInterest * 100) / 100,
      balance: Math.round(balance * 100) / 100,
    });
  }

  schedule.push({
    month: tenure,
    emi: Math.round((balance + monthlyInterest) * 100) / 100,
    principal: Math.round(balance * 100) / 100,
    interest: Math.round(monthlyInterest * 100) / 100,
    balance: 0,
  });

  totalInterest += monthlyInterest;

  return {
    emi: Math.round(emi * 100) / 100,
    totalInterest: Math.round(totalInterest * 100) / 100,
    totalPayable: Math.round((principal + totalInterest) * 100) / 100,
    effectivePrincipal: principal,
    schedule,
  };
}
