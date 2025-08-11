class Vehicle {
    protected name:string;
    protected speed: number;
    protected id:number |string;
    constructor(name:string, speed:number,id:number|string) {
        this.name=name;
        this.speed=speed;
        this.id=id ;
    }
     public slowDown(amount:number):void{
    this.speed=Math.max(0,this.speed-amount);
    }

    public speedUp(amount:number):void{
       this.speed+=amount;
    }

    public showSpeed():void{
       console.log(
        ` dung de in ra toc do hien tai Name: ${this.name}, speed:${this.speed} km/h,id=${this.id} `);
    }
       //ham in thong tin chung
    printtInfo():void{
        console.log(` Name: ${this.name}, speed:${this.speed},id=${this.id}`);

        
    }
}

class Bicycle extends Vehicle {
    private gear:number;
    constructor(name:string, speed:number,id:number|string,gear:number) {
        super(name,speed,id);
        this.gear=gear;
    }
    //ghi de phuong thuc thong tin  
    //luon ph nho
    public printtInfo(): void {
        super.printtInfo();
        console.log(`Gear:${this.gear}`);
        
    }
}
//tao 1 thuc the , tien hanh tnag giam toc do - in ra thong tin
const Car= new Bicycle("VietNam",2,1,4);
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