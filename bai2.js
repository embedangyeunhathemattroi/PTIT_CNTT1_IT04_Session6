class Vehicle {
    constructor(name, speed, id) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    slowDown(amount) {
        this.speed = Math.max(0, this.speed - amount);
    }
    speedUp(amount) {
        this.speed += amount;
    }
    showSpeed() {
        console.log(` dung de in ra toc do hien tai Name: ${this.name}, speed:${this.speed} km/h,id=${this.id} `);
    }
    //ham in thong tin chung
    printtInfo() {
        console.log(` Name: ${this.name}, speed:${this.speed},id=${this.id}`);
    }
}
class Bicycle extends Vehicle {
    constructor(name, speed, id, gear) {
        super(name, speed, id);
        this.gear = gear;
    }
    //ghi de phuong thuc thong tin  
    //luon ph nho
    printtInfo() {
        super.printtInfo();
        console.log(`Gear:${this.gear}`);
    }
}
//tao 1 thuc the , tien hanh tnag giam toc do - in ra thong tin
const Car = new Bicycle("VietNam", 2, 1, 4);
console.log("In ra gtri ban dau");
Car.printtInfo();
console.log("Tang toc len 5 \n");
Car.speedUp(5);
Car.showSpeed();
console.log("giam toc ve 5 \n");
Car.slowDown(5);
Car.showSpeed();
console.log("Cap nhat lai thong tin");
Car.printtInfo();
