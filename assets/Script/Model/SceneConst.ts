
/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { GlobalUserItem, SystemConfig, LogonInfo } from "../Model/GlobalUserItem";
//场景路径
export class SceneConst {
    public static LOGON_SCENE: string = "Client/LogonLayer";//登陆
    // public static MAIN_SCENE: string = "Client/PlazaLayer";//主页
    public static LAND_SCENE: string = "Game/Land/GameScene";//斗地主
    public static REDVSBLACK_SCENE: string = "Game/RedVsBlack/GameScene";//红黑大战
    public static get MAIN_SCENE():string{
        var sceneName = "";
        // if(GlobalUserItem.bGGcheck){
        //     sceneName = "Client/PlazaLayer_GG";
        // }else{
        //     sceneName = "Client/PlazaLayer";
        // }
        // sceneName = "Client/Hall";
        sceneName = "Hall";
        return sceneName;
    }

    public static SCENE_HALL_CLEAR_DIR = [
        "images/gdHall",
    ]
}

export enum GAME_KINDID {
    FishHW = 30100002,
}


// 定义一个名片类型
interface BusinessCard {
    name: string;
    position: string;
    phoneNumber: string;
}

export class TestFunc {
    
    public static testA = function(){
        // 假设 tick.cardArr 是一个 BusinessCard 类型的数组
        const tick: { cardArr: BusinessCard[] } = {
            cardArr: [
                { name: "Alice", position: "Manager", phoneNumber: "123-456-7890" },
                { name: "Bob", position: "Developer", phoneNumber: "987-654-3210" },
                { name: "Charlie", position: "Designer", phoneNumber: "456-789-0123" }
            ]
        };

        // 使用 for...of 循环遍历名片数组
        for (const cardCmpt of tick.cardArr) {
            // 在循环体内可以访问每个名片对象的属性
            // console.log("Name:", cardCmpt.name);
            // console.log("Position:", cardCmpt.position);
            // console.log("Phone Number:", cardCmpt.phoneNumber);
            // console.log("--------------------");
        }
    }
}

