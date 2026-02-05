/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
// /*
// *工具类
// */
import { GameFrameEngine } from "../Model/GameFrameEngine";
import { ExternalFun } from "../External/ExternalFun";
import { Label, Node, instantiate, log, sys } from "cc";

export default class GameTool {

    private static maxPlayerCount: number = 3;

    //从数组中删除元素
    public static removeFromArr(t: any, a: Array<any>): void {
        var index: number = a.indexOf(t);
        if (index > -1)
            a.splice(index, 1);
    }
    //获取组件绑定的脚本
    // public static getScript<T extends Component>(node: Node, type: { prototype: T }): T {
    //     return node.getComponent(type);
    // }
    //根据chiarID获取显示位置（自己固定为1）
    public static getPositionByChiarID(chirID: number, maxCnt: number = 3) {
        //这个函数在某些游戏中可能要特殊处理
        this.maxPlayerCount = maxCnt;
        var middlePosition: number = 1;
        var positionOffset: number = middlePosition - GameFrameEngine.getInstance().GetChairID();
        var PLAYER_MAX: number = this.maxPlayerCount;
        return (chirID + positionOffset + PLAYER_MAX) % PLAYER_MAX;
    }
    //根据显示位置获取chiarID
    public static getChairIDByPosition(pos: number, maxCnt: number = 3) {
        //这个函数在某些游戏中可能要特殊处理
        this.maxPlayerCount = maxCnt;
        var middlePosition: number = 1;
        var positionOffset: number = middlePosition - GameFrameEngine.getInstance().GetChairID();
        var PLAYER_MAX: number = this.maxPlayerCount;
        return (pos - positionOffset + PLAYER_MAX) % PLAYER_MAX;
    }
    //改成印度的万亿--林
    //保留两位小数获取数字
    public static getGoldText(gold: number): string {
        return ExternalFun.getStrForNumberFloor(gold, 2);
    }
    public static getGoldText2(gold: number): string {
        return ExternalFun.getStrForNumberFloor(gold, 2);
    }

    public static getNumString(num: number): string {
        // num += 0.5;
        return "" + Math.floor(num * 100) / 100;
    }

    public static showTip(text: string, time: number = 1) {
        ExternalFun.getToastLayer().showToast(time, text);
    }

    //--林
    public static getEnglishAndDigit(num: number) {
        if (num == 0) return "";
        var name = "" + num;
        var end = "";
        if (num > 10 && num < 20) {
            name = num + "th";
        } else {
            var Bit = num % 10;
            switch (Bit) {
                case 0:
                    end = "th";
                    break;
                case 1:
                    end = "st";
                    break;
                case 2:
                    end = "nd";
                    break;
                case 3:
                    end = "rd";
                    break;
                case 4:
                case 5:
                case 6:
                case 7:
                case 8:
                case 9:
                    end = "th";
                    break;
            }
            name += end;
        }
        return name;
    }

    //返回几次方 最小值
    public static getNumOfPow(base, aimNum) {
        var mi = 1;
        var tmp = base;
        while (tmp < aimNum) {
            tmp = tmp * base;
            mi++;
        }
        return mi;
    }

    public static createItems_News(parent: Node, item: Node, arr: []) {
        parent.removeAllChildren();
        for (var i = 0; i < arr.length; i++) {
            var pre = instantiate(item);
            pre.active = true;
            parent.addChild(pre);
        }
    }

    public static setNameLength(nameStr, lab_node: Label, maxLength = 8) {
        if (nameStr.length > maxLength) {
            nameStr = nameStr.substr(0, maxLength);
            lab_node.horizontalAlign = Label.HorizontalAlign.LEFT;
            lab_node.verticalAlign = Label.VerticalAlign.TOP;
        } else {
            lab_node.horizontalAlign = Label.HorizontalAlign.CENTER;
            lab_node.verticalAlign = Label.VerticalAlign.CENTER;
        }
        lab_node.string = nameStr;
    }

    //
    public static setNameLimit(nameStr, lab_node: Label, maxLength = 8) {
        if (nameStr.length > maxLength) {
            nameStr = nameStr.substr(0, maxLength) + "..";
        } else {

        }
        lab_node.string = nameStr;
    }

    public static timeStampToClock(stamp) {
        // s:m:h
        let seconds = stamp % 60;
        let min = Math.floor(stamp / 60)
        let hour = Math.floor(min / 60)
        let day = Math.floor(hour / 24)
        let str = ""
        if (seconds >= 0) {
            str = String(seconds).padStart(2, "0") + str;
        }

        if ((min - hour * 60) >= 0 && (min - hour * 60) < 60) {
            str = String((min - hour * 60)).padStart(2, "0") + ":" + str;

        }

        if (hour > 0) {
            str = String(hour).padStart(2, "0") + ":" + str;
        }

        return str;
    }

    public static isPositiveNumber(str){
        return /^(0|[1-9]\d*)(\.\d+)?$/.test(str);
    }

    public static formatString2Score(sStr) {
        // return sStr;
        let tStr = '';
        if (typeof sStr !== 'string') {
            tStr = '' + sStr;
        } else {
            tStr = sStr.slice(0);
        }
        // this.print(tStr)
        let repStr1 = tStr.replace(/[^0-9]/ig, ",");
        let numSplit = repStr1.split(",");
        let startI = 0;
        let tempStr = "";
        for (let i = 0; i < tStr.length; ++i) {
            if (tStr[i] >= '0' && tStr[i] <= '9') {
                for (; startI < numSplit.length; ++startI) {
                    if (numSplit[startI] != "") {
                        let num = parseFloat(numSplit[startI]);
                        let p = 2;
                        if (num % 10 == 0) {
                            p = 1;
                        }
                        if (num % 100 == 0) {
                            p = 0;
                        }
                        tempStr += (num / 100).toFixed(p);
                        i += numSplit[startI].length - 1;
                        startI++;
                        break;
                    }
                }
            } else {
                tempStr += tStr[i];
            }
        }

        // this.print(repStr1);
        // this.print(repStr2);
        // this.print(numSplit);
        // this.print(strSplit);
        // this.print(tempStr);
        return tempStr;
    }

    public static getScoreFmt(str: number) {
        return parseFloat(str.toFixed(2));
    }

    public static getMul100(str: number) {
        return Number((str * 100).toFixed(0));
    }

    public static formatDate(date) {
        var seperator1 = "-";
        var seperator2 = ":";
        var month = date.getMonth() + 1;
        var strDate = date.getDate();
        if (month >= 1 && month <= 9) {
            month = "0" + month;
        }

        if (strDate >= 0 && strDate <= 9) {
            strDate = "0" + strDate;
        }

        var strHour = date.getHours();
        if (strHour >= 0 && strHour <= 9) {
            strHour = "0" + strHour;
        }

        var strMinutes = date.getMinutes();
        if (strMinutes >= 0 && strMinutes <= 9) {
            strMinutes = "0" + strMinutes;
        }

        var strSecond = date.getSeconds();
        if (strSecond >= 0 && strSecond <= 9) {
            strSecond = "0" + strSecond;
        }

        var currentdate = date.getFullYear() + seperator1 + month + seperator1 + strDate
            + " " + strHour + seperator2 + strMinutes
            + seperator2 + strSecond;
        return currentdate;
    }

    public static getLocalStorageVaule(strKey, defaultVaule) {
        var vaule = sys.localStorage.getItem(strKey);
        if (GameTool.IsEmpty(vaule)) {
            return defaultVaule;
        }
        return vaule;
    }



    public static IsEmpty(obj) {//判断字符创是否为空
        if (typeof obj == "undefined" || obj == null || obj == "") {
            return true;
        } else {
            return false;
        }
    }

    public static setLocalStorageVaule(strKey, vaule) {
        if (strKey == "LanguageKey") {
            log("[setLocalStorageVaule] =:" + vaule);
            if (vaule != "pu") return;
        }
        sys.localStorage.setItem(strKey, vaule);
    }
}