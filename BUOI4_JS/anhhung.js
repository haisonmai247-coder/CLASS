name = "Mai Hai Son"
mssv = 8724302028;
document.write("Tôi tên là" + name + " – MSSV:" + mssv + "sẽ quyết tâm trở thành 1 anh hùng JS");

level = 1;
xp = 0;

skillPoint= 5;

xp=150 * (level - 1) + 200;

skillPoint = skillPoint + xp /10;

document.write("<br>"+ name + " sẽ là Anh Hùng Javascript");
document.write("<br>Cấp độ hiện tại của bạn là " + level);
strength= 0.6*skillPoint+0.1*xp;
agility=0.2*skillPoint+0.2*xp;
intel=0.2*skillPoint+10*level;
document.write("<br>Chỉ số strength của bạn là" + strength);
document.write("<br>LEVEL UP! Chúc mừng bạn lên cấp 3! XP +200" + level);

xp=xp+200;

tennhap = prompt("Ban ten gi?" ,"");
if(name == tennhap){
    console.log("Ghi log: Chính xác! Bạn có trí nhớ rất tốt! intel+5! ")
    intel =+5;
}
else{
    console.log("Tệ thật! Tên chính mình mà không nhớ sao?! intel -5!")
    intel =-5;
}

luachon = prompt("Bạn muốn chọn phân cấp nào? a: Chien Binh b: Sat Thu c: Tho San" )
phancap = "";
    switch(luachon){
        case "a":
            phancach="Chiến Binh"
            strength += 15;
            agility -= 10;
            intel -= 5;
        break;
        case "b":
            phancach="Sat thu"
            strength -= 15;
            agility += 10;
            intel -= 5;
        break;
        case "c":
            phancach="Tho san"
            strength -= 15;
            agility += 15;
            intel -= 5;
        break;
    }
    document.write("LEVEL UP! Chúc mừng bạn lên cấp 4! XP +700");
    xp =+ 700;


    /* ========================================================
Trước khi vào trận chiến, cần xem lại các chỉ số của bạn
và xem xét các thông tin của đối thủ.
========================================================*/
level = 5; // Đảm bảo bạn sẽ ở cấp độ 5
var health = level + 100;// Khi lượng máu <= 0 thì bạn sẽ chết
console.log(strength); // Quyết định mức sát thương
console.log(agility); // Quyết định xác suất né đòn
console.log(intel); // Quyết định xác suất chí mạng
/* ========================================================
Rồng Già
——–
Chậm chạp và yếu ớt hơn so với đồng loại, nhưng vẫn rất
nguy hiểm với khả năng phun lửa có thể gây sát thương chí
mạng rất cao
========================================================*/
var dragonHealth = 600;
var dragonStr = 100;
var dragonAgi = 15;
var dragonInt = 80;



var gameContinue = true;
while (gameContinue) {
    // Anh hùng tấn công!
    var heroHit = Math.random() * 100 > dragonAgi;
    if (heroHit) {
        dragonHealth = dragonHealth - strength;
        alert('TRẢM LONG! Bạn gây sát thương ' + strength + ' điểm cho Rồng!');
        var heroCritical = Math.random() * 100 < intel;
        if (heroCritical) {
            dragonHealth = dragonHealth - strength * 2; // Double damage
            alert('CHÍ MẠNG! Bạn gây sát thương chí mạng thêm ' + strength * 2 + ' điểm cho Rồng!');
        }
    } else alert('XÍ HỤT! Rồng đã lượn tránh được đòn tấn công của Bạn!');
    // Rồng tấn công!
    var dragonHit = Math.random() * 100 > agility;
    if (dragonHealth <= 0) {
        // Rồng lên bàn thờ
        gameContinue = false;
        alert('CHIẾN THẮNG!!! Chúc mừng bạn đã chiến thắng!!!');
    } else {
        if (dragonHit) {
            health = health - dragonStr;
            alert('HỎA CẦU! Rồng gây sát thương ' + dragonStr + ' điểm cho Bạn!');
            var dragonCritical = Math.random() * 100 < dragonInt;
            if (dragonCritical) {
                health = health - dragonStr * 2; // Double damage
                alert('CHÍ MẠNG! Rồng gây sát thương chí mạng thêm ' + dragonStr * 2 + ' điểm cho Bạn!');
            }
        } else alert('XÍ HỤT! Bạn đã tránh được đòn tấn công từ Rồng!');
    }
    // Kiểm tra xem Anh Hùng có bị nướng?!
    if (health <= 0) {
        gameContinue = false;
        alert('THẤT BẠI!!! Chúc mừng bạn đã có tên trên menu món tối của Rồng: Hiệp sĩ nướng lá lốt!');
    }
};


