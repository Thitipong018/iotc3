/**
 * Blynk Cloud API Configuration
 * Template ID: TMPL60LVGLLXu
 * Template Name: IOT1
 */
const BLYNK_CONFIG = {
    BASE_URL: "https://sgp1.blynk.cloud/external/api",
    TOKEN: "ZTfaj5J2rKLp16XqoIA0AXTJ-ONXoCc6",
    PINS: {
        LED1: "V0",        // สถานะเปิด-ปิดไฟหลัก
        LED2_PUMP: "V1",   // สถานะเปิด-ปิดปั๊มน้ำ
        HUMIDITY: "V2",    // ความชื้น (%)
        TEMP: "V3",        // อุณหภูมิ (°C)
        USER: "V4",        // ชื่อผู้ใช้สำหรับ Login
        PASS: "V5"         // รหัสผ่านสำหรับ Login
    }
};

const BlynkAPI = {
    async getPin(pin) {
        try {
            const url = `${BLYNK_CONFIG.BASE_URL}/get?token=${BLYNK_CONFIG.TOKEN}&${pin}`;
            const response = await fetch(url, { cache: "no-store" });
            if (!response.ok) throw new Error(`ไม่สามารถเชื่อมต่อ Pin ${pin} ได้`);
            const text = await response.text();
            return text.trim();
        } catch (error) {
            console.error(`API Get Error (${pin}):`, error);
            return null;
        }
    },

    async updatePin(pin, value) {
        try {
            const url = `${BLYNK_CONFIG.BASE_URL}/update?token=${BLYNK_CONFIG.TOKEN}&${pin}=${encodeURIComponent(value)}`;
            const response = await fetch(url);
            return response.ok;
        } catch (error) {
            console.error(`API Update Error (${pin}):`, error);
            return false;
        }
    },

    async login(inputUser, inputPass) {
        const [validUser, validPass] = await Promise.all([
            this.getPin(BLYNK_CONFIG.PINS.USER),
            this.getPin(BLYNK_CONFIG.PINS.PASS)
        ]);

        if (validUser === null || validPass === null) {
            return { success: false, message: "ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ Blynk ได้" };
        }

        if (inputUser === validUser && inputPass === validPass) {
            sessionStorage.setItem("iot_auth", "true");
            sessionStorage.setItem("iot_user", inputUser);
            return { success: true };
        }

        return { success: false, message: "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง" };
    },

    async getDashboardData() {
        const [led1, led2, humidity, temp] = await Promise.all([
            this.getPin(BLYNK_CONFIG.PINS.LED1),
            this.getPin(BLYNK_CONFIG.PINS.LED2_PUMP),
            this.getPin(BLYNK_CONFIG.PINS.HUMIDITY),
            this.getPin(BLYNK_CONFIG.PINS.TEMP)
        ]);

        return {
            led1: led1 === "1",
            led2: led2 === "1",
            humidity: humidity !== null ? parseFloat(humidity).toFixed(1) : "--",
            temp: temp !== null ? parseFloat(temp).toFixed(1) : "--"
        };
    },

    logout() {
        sessionStorage.removeItem("iot_auth");
        sessionStorage.removeItem("iot_user");
        if (typeof navigateWithWind === "function") {
            navigateWithWind("index.html");
        } else {
            window.location.href = "index.html";
        }
    }
};
