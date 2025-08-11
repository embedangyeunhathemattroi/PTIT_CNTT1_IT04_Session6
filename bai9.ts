// =======================
// Lớp MenuItem - Món ăn / thức uống
// =======================
class MenuItem {
    public id: number;    // Mã món ăn
    public name: string;  // Tên món
    public price: number; // Giá tiền

    constructor(id: number, name: string, price: number) {
        this.id = id;
        this.name = name;
        this.price = price;
    }
}

// =======================
// Lớp Table - Bàn ăn
// =======================
class Table {
    public id: number;       // Mã bàn
    public capacity: number; // Sức chứa
    public available: boolean; // Bàn còn trống hay không

    constructor(id: number, capacity: number, available: boolean = true) {
        this.id = id;
        this.capacity = capacity;
        this.available = available;
    }
}

// =======================
// Lớp Reservation - Đặt bàn
// =======================
class Reservation {
    public id: number;           // Mã đặt bàn
    public customerName: string; // Tên khách
    public tableId: number;      // Mã bàn đặt

    constructor(id: number, customerName: string, tableId: number) {
        this.id = id;
        this.customerName = customerName;
        this.tableId = tableId;
    }
}

// =======================
// Lớp Order - Đặt món
// =======================
class Order {
    public id: number;         // Mã đơn hàng
    public tableId: number;    // Mã bàn
    public items: MenuItem[];  // Danh sách món

    constructor(id: number, tableId: number, items: MenuItem[]) {
        this.id = id;
        this.tableId = tableId;
        this.items = items;
    }

    // Tính tổng tiền
    public getTotal(): number {
        return this.items.reduce((total, item) => total + item.price, 0);
    }
}

// =======================
// Lớp Restaurant - Quản lý nhà hàng
// =======================
class Restaurant {
    public menu: MenuItem[];         // Menu của nhà hàng
    public tables: Table[];          // Danh sách bàn
    public reservations: Reservation[]; // Danh sách đặt bàn
    public orders: Order[];          // Danh sách đơn hàng

    constructor() {
        this.menu = [];
        this.tables = [];
        this.reservations = [];
        this.orders = [];
    }

    // Thêm món vào menu
    public addMenuItem(item: MenuItem): void {
        this.menu.push(item);
    }

    // Thêm bàn mới
    public addTable(table: Table): void {
        this.tables.push(table);
    }

    // Đặt bàn
    public makeReservation(reservationId: number, customerName: string, tableId: number): void {
        const table = this.tables.find(t => t.id === tableId);
        if (!table) {
            console.log("Không tìm thấy bàn!");
            return;
        }
        if (!table.available) {
            console.log(` Bàn số ${tableId} đã được đặt trước!`);
            return;
        }
        // Cập nhật trạng thái bàn và lưu vào danh sách đặt bàn
        table.available = false;
        const reservation = new Reservation(reservationId, customerName, tableId);
        this.reservations.push(reservation);
        console.log(` Đặt bàn số ${tableId} thành công cho khách ${customerName}.`);
    }

    // Đặt món ăn cho bàn
    public placeOrder(orderId: number, tableId: number, itemIds: number[]): void {
        const table = this.tables.find(t => t.id === tableId);
        if (!table) {
            console.log("Không tìm thấy bàn!");
            return;
        }
        if (table.available) {
            console.log(` Bàn số ${tableId} chưa được đặt, không thể gọi món!`);
            return;
        }
        // Lấy danh sách món từ menu
        const orderItems = this.menu.filter(item => itemIds.includes(item.id));
        const order = new Order(orderId, tableId, orderItems);
        this.orders.push(order);
        console.log(` Đã đặt món cho bàn số ${tableId}.`);
    }

    // Tính tiền cho bàn và thanh toán
    public generateBill(tableId: number): void {
        const order = this.orders.find(o => o.tableId === tableId);
        if (!order) {
            console.log("Không tìm thấy đơn hàng của bàn này!");
            return;
        }
        const total = order.getTotal();
        console.log(`💵 Tổng tiền bàn ${tableId}: ${total} VND`);

        // Sau khi thanh toán, đặt bàn về trạng thái trống
        const table = this.tables.find(t => t.id === tableId);
        if (table) {
            table.available = true;
        }
        console.log(` Bàn ${tableId} đã sẵn sàng cho khách mới.`);
    }
}

// =======================
// Demo Chạy thử
// =======================
const restaurant = new Restaurant();

// Thêm món ăn vào menu
restaurant.addMenuItem(new MenuItem(1, "Phở bò", 50000));
restaurant.addMenuItem(new MenuItem(2, "Bánh mì", 20000));
restaurant.addMenuItem(new MenuItem(3, "Cà phê sữa", 25000));

// Thêm bàn
restaurant.addTable(new Table(1, 4));
restaurant.addTable(new Table(2, 2));

// Đặt bàn
restaurant.makeReservation(101, "Nguyễn Văn A", 1);

// Đặt món
restaurant.placeOrder(201, 1, [1, 3]); // Bàn 1 gọi Phở bò + Cà phê sữa

// Tính tiền
restaurant.generateBill(1);
