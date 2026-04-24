import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

type Screen = 'login' | 'signup' | 'accounts' | 'statement' | 'deposit' | 'withdraw' | 'transfer';
type Period = '15' | '30' | '60' | 'all';
type TransactionKind = 'Compra' | 'Receita' | 'Deposito' | 'Saque' | 'Transferencia';

type Account = {
  id: string;
  description: string;
  balance: number;
};

type Transaction = {
  id: number;
  kind: TransactionKind;
  description: string;
  date: string;
  amount: number;
};

type Contact = {
  account: string;
  name: string;
  initials: string;
};

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  screen: Screen = 'login';
  userName = 'Gremis Tovar';
  email = '';
  password = '';
  accounts: Account[] = [
    { id: 'CC-2', description: 'Conta Corrente', balance: 50 },
    { id: 'CP-2', description: 'Conta Poupanca', balance: 900 },
  ];
  selectedAccountId: string | null = null;
  transactions: Transaction[] = [
    { id: 1, kind: 'Compra', description: 'Compra 5', date: '2026-04-19', amount: -500 },
    { id: 2, kind: 'Compra', description: 'Compra 5', date: '2026-04-19', amount: -500 },
    { id: 3, kind: 'Compra', description: 'Compra 4', date: '2026-04-18', amount: -500 },
    { id: 4, kind: 'Receita', description: 'Receita 1', date: '2026-04-18', amount: 5000 },
    { id: 5, kind: 'Compra', description: 'Compra 3', date: '2026-04-17', amount: -500 },
    { id: 6, kind: 'Compra', description: 'Compra 2', date: '2026-04-12', amount: -500 },
    { id: 7, kind: 'Compra', description: 'Compra 1', date: '2026-04-10', amount: -500 },
  ];
  contacts: Contact[] = [
    { account: 'CC-2', name: 'Eduardo Jose', initials: 'EJ' },
    { account: 'CC-3', name: 'Gremis Tovar', initials: 'GT' },
    { account: 'CP-2', name: 'Fernanda Sousa', initials: 'FS' },
    { account: 'CC-1', name: 'Jose da Silva', initials: 'JS' },
    { account: 'CP-1', name: 'Marina Sousa', initials: 'MS' },
  ];
  showBalance = true;
  period: Period = 'all';
  amount = '';
  search = '';
  selectedContact: Contact | null = null;
  message = '';

  readonly currencyFormatter = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
  readonly dateFormatter = new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
  });

  get selectedAccount(): Account | null {
    return this.accounts.find((account) => account.id === this.selectedAccountId) ?? null;
  }

  get balance(): number {
    return this.selectedAccount?.balance ?? 0;
  }

  get filteredTransactions(): Transaction[] {
    if (this.period === 'all') {
      return this.transactions;
    }

    const maxAge = Number(this.period);
    const referenceDate = new Date('2026-04-24T12:00:00');

    return this.transactions.filter((transaction) => {
      const date = new Date(`${transaction.date}T12:00:00`);
      const ageInDays = Math.floor(
        (referenceDate.getTime() - date.getTime()) / (1000 * 60 * 60 * 24),
      );
      return ageInDays <= maxAge;
    });
  }

  get filteredContacts(): Contact[] {
    const term = this.search.trim().toLowerCase();

    if (!term) {
      return this.contacts;
    }

    return this.contacts.filter(
      (contact) =>
        contact.name.toLowerCase().includes(term) ||
        contact.account.toLowerCase().includes(term),
    );
  }

  get choosingContact(): boolean {
    return this.amount.trim().length > 0 && !this.message;
  }

  access(): void {
    if (!this.email || !this.password) {
      this.message = 'Informe e-mail e senha para continuar.';
      return;
    }

    this.message = '';
    this.screen = 'accounts';
  }

  signup(): void {
    if (!this.userName.trim() || !this.email || !this.password) {
      this.message = 'Preencha nome, e-mail e senha.';
      return;
    }

    this.userName = this.userName.trim();
    this.message = '';
    this.screen = 'accounts';
  }

  showSignup(): void {
    this.message = '';
    this.screen = 'signup';
  }

  showLogin(): void {
    this.message = '';
    this.screen = 'login';
  }

  logout(): void {
    this.password = '';
    this.amount = '';
    this.search = '';
    this.selectedContact = null;
    this.selectedAccountId = null;
    this.message = '';
    this.screen = 'login';
  }

  selectAccount(account: Account): void {
    this.selectedAccountId = account.id;
    this.message = '';
    this.screen = 'statement';
  }

  navigate(screen: Screen): void {
    this.screen = screen;
  }

  setPeriod(value: string): void {
    this.period = value as Period;
  }

  toggleBalance(): void {
    this.showBalance = !this.showBalance;
  }

  moneyOperation(mode: 'deposit' | 'withdraw'): void {
    const value = this.parseAmount(this.amount);

    if (!value) {
      this.message = 'Digite um valor valido.';
      return;
    }

    if (mode === 'withdraw' && value > this.balance) {
      this.message = 'Saldo insuficiente para saque.';
      return;
    }

    this.addTransaction({
      kind: mode === 'deposit' ? 'Deposito' : 'Saque',
      description: mode === 'deposit' ? 'Deposito em conta' : 'Saque em conta',
      amount: mode === 'deposit' ? value : -value,
    });
  }

  transferValue(): void {
    const value = this.parseAmount(this.amount);

    if (!value) {
      this.message = 'Digite um valor valido.';
      return;
    }

    if (value > this.balance) {
      this.message = 'Saldo insuficiente para transferencia.';
      return;
    }

    this.message = '';
    this.screen = 'transfer';
  }

  completeTransfer(contact: Contact): void {
    const value = this.parseAmount(this.amount);

    if (!value) {
      this.message = 'Digite um valor valido.';
      this.screen = 'transfer';
      return;
    }

    this.selectedContact = contact;
    this.addTransaction({
      kind: 'Transferencia',
      description: `Transferencia para ${contact.name}`,
      amount: -value,
    });
  }

  addTransaction(transaction: Omit<Transaction, 'id' | 'date'>): void {
    this.transactions = [
      {
        ...transaction,
        id: Date.now(),
        date: new Date().toISOString().slice(0, 10),
      },
      ...this.transactions,
    ];

    if (this.selectedAccountId) {
      this.accounts = this.accounts.map((account) =>
        account.id === this.selectedAccountId
          ? { ...account, balance: account.balance + transaction.amount }
          : account,
      );
    }

    this.amount = '';
    this.message = 'Operação realizada com sucesso.';
    this.screen = 'statement';
  }

  formatCurrency(value: number): string {
    return this.currencyFormatter.format(value);
  }

  formatTransactionValue(value: number): string {
    return this.currencyFormatter.format(Math.abs(value));
  }

  formatDate(value: string): string {
    return this.dateFormatter.format(new Date(`${value}T12:00:00`));
  }

  private parseAmount(value: string): number {
    const normalized = value.replace(/\./g, '').replace(',', '.');
    const parsed = Number(normalized);

    if (!Number.isFinite(parsed) || parsed <= 0) {
      return 0;
    }

    return parsed;
  }
}
