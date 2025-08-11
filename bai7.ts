// =======================
// LỚP CHA: Account
// =======================
class Account {
    public accountNumber: string;    // Số tài khoản (ai cũng truy cập được)
    protected balance: number;       // Số dư (chỉ lớp này và lớp con truy cập được)
    protected history: string[];     // Lịch sử giao dịch
    protected status: string;        // Trạng thái tài khoản

    // Hàm khởi tạo
    constructor(accountNumber: string, balance: number = 0, status: string = "active") {
        this.accountNumber = accountNumber;
        this.balance = balance;
        this.history = [];
        this.status = status;
    }

    // Phương thức nạp tiền
    public deposit(amount: number): void {
        if (amount <= 0) {
            console.log("⚠ Số tiền nạp phải > 0");
            return;
        }
        this.balance += amount; // Cộng tiền
        this.history.push(`Nạp ${amount} - Số dư: ${this.balance}`); // Lưu lịch sử
        console.log(`Nạp ${amount} thành công. Số dư hiện tại: ${this.balance}`);
    }

    // Phương thức rút tiền
    public withdraw(amount: number): void {
        if (amount <= 0) {
            console.log(" Số tiền rút phải > 0");
            return;
        }
        if (amount > this.balance) {
            console.log(" Không đủ số dư");
            return;
        }
        this.balance -= amount; // Trừ tiền
        this.history.push(`Rút ${amount} - Số dư: ${this.balance}`); // Lưu lịch sử
        console.log(`Rút ${amount} thành công. Số dư hiện tại: ${this.balance}`);
    }

    // Xem lịch sử giao dịch
    public showHistory(): void {
        console.log(` Lịch sử giao dịch của TK ${this.accountNumber}:`);
        if (this.history.length === 0) {
            console.log("Chưa có giao dịch.");
            return;
        }
        this.history.forEach((item, index) => {
            console.log(`${index + 1}. ${item}`);
        });
    }
}

// =======================
// LỚP CON: SavingAccount
// =======================
class SavingAccount extends Account {
    private interestRate: number; // Lãi suất

    constructor(accountNumber: string, balance: number, status: string, interestRate: number) {
        super(accountNumber, balance, status); // Gọi constructor lớp cha
        this.interestRate = interestRate;
    }

    // Ghi đè phương thức rút tiền (chỉ rút đến khi số dư = 0)
    public withdraw(amount: number): void {
        if (amount <= 0) {
            console.log(" Số tiền rút phải > 0");
            return;
        }
        if (amount > this.balance) {
            console.log(" Không thể rút quá số dư hiện tại");
            return;
        }
        this.balance -= amount;
        this.history.push(`Rút ${amount} - Số dư: ${this.balance}`);
        console.log(` Rút ${amount} thành công. Số dư hiện tại: ${this.balance}`);
    }
}



// Tạo tài khoản tiết kiệm
const mySaving = new SavingAccount("123456", 5000, "active", 0.05);

// Nạp tiền
mySaving.deposit(2000);

// Rút 3000
mySaving.withdraw(3000);

// Rút hết số còn lại (4000)
mySaving.withdraw(4000);

// Thử rút khi không còn tiền
mySaving.withdraw(100);

// In lịch sử giao dịch
mySaving.showHistory();
