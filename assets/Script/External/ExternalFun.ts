// // import { Alert } from "../publicView/Alert"
// // import {WindowAction,TYPE_WINDOW_ACTION} from "./WindowAction";

import { _decorator, Settings, AssetManager, Node, EventTarget, screen, Graphics, Label, SpriteFrame, Prefab, Canvas, director, log, instantiate, UITransform, v3, tween, assetManager, Skeleton, sp, dragonBones, SpriteAtlas, view, Screen, easing, Camera, sys, error, Size, ResolutionPolicy, size, macro, settings, ImageAsset, Texture2D, SceneAsset, Sprite, LabelAtlas, resources, rect, Asset, Rect, Vec2, isValid, Vec3 } from 'cc';
// import { MyByteArray } from "../MyByteArray";
import { ToastLayer } from "../Client/ToastLayer";
import { AudioPlay } from "./AudioPlay";
// import { md5 } from "../External/md5";
import { EventTargetManager } from "../Model/EventTargetManager"
// import GameTool from "../Game/GameTool";
import { GlobalUserItem } from "../Model/GlobalUserItem";
import { Ablic } from "../anulic/Ablic";
import { HttpMgr } from '../Net/HttpMgr';
import { GlobalLanText } from '../Lan/GlobalLanText';
import { MultiPlatform } from './MultiPlatform';
import { PublicDefine } from '../Model/PublicDefine';
import SceneManager from '../Model/SceneManager';
import { BAO_NET_G_TYPE, CONTRY_TAG } from '../Game/Common/CommonConst';
// import { builtinModules } from "module";

export class ExternalFun {

    private static instance: ExternalFun = null;
    public static getInstance(): ExternalFun {
        if (null == this.instance) {
            this.instance = new ExternalFun();
        }
        return this.instance;
    }
    public static defColor: string = "";
    public static defSprite: string = "";
    //    //长度为4的数组获取一个4字节的数
    public static bit(arr: Array<number>): number {
        // cc.log((arr[0] << 24) + (arr[1] << 16) + (arr[2] << 8) + arr[3]);
        return (arr[0] << 24) + (arr[1] << 16) + (arr[2] << 8) + arr[3];
    }
    //    // public static getWindowAction():WindowAction{
    //    //     return WindowAction.getInstance();
    //    // }
    //    //获取一个预制体节点

    public static randomNumber(min: number, max: number): number {
        return Math.floor(Math.random() * (max - min)) + min;
    }
    public static getBundlePrefabNode(bundle: AssetManager.Bundle, prefabName: string): Node {
        var prefabResource: Prefab = bundle.get("images/" + prefabName, Prefab);
        if (!prefabResource) {
            log("加载预制体资源失败", "images/" + prefabName);
            return;
        }
        if (!(prefabResource instanceof Prefab)) {
            log('你载入的不是预制资源!');
            return;
        }
        return instantiate(prefabResource);
    }

    // hall use
    public static getBundlePrefabNode1(bundle: AssetManager.Bundle, prefabName: string): Node {
        var prefabResource: Prefab = bundle.get(GlobalLanText.getLoadDir() + "/" + prefabName, Prefab);
        if (!prefabResource) {
            log("加载预制体资源失败", GlobalLanText.getLoadDir() + "/" + prefabName);
            return;
        }
        if (!(prefabResource instanceof Prefab)) {
            log('你载入的不是预制资源!');
            return;
        }
        return instantiate(prefabResource);
    }

    //    //把数字以万，亿标识，index为保留小数点后几位
    public static formatScoreText(llScore: number, index: number): string {
        var str: string = "";
        if (llScore < 10000) {
            str = str + llScore
            return str
        }
        else if (llScore < 100000000) {
            //先除以10000
            str = str + llScore / 10000;
            //按小数点位数取值  
            //取出小数点前和小数点后的数字
            var arr1 = str.split(".", 2);
            //拼接字串
            if (arr1.length == 1) {
                str = arr1[0] + ".";
                //加0
                for (var i = 0; i < index; i++) {
                    str = str + "0"
                }
                str = str + "万"
                return str
            }
            else {
                //小数点后面有数字，按保留小数点个数来
                if (arr1[1].length < index) {
                    //加0
                    for (var i = arr1[1].length; i < index; i++) {
                        str = str + "0"
                    }
                }
                str = arr1[0] + "." + arr1[1].substring(0, index) + "万";
                return str
            }
        }
        else {
            //先除以100000000
            str = str + llScore / 100000000;
            //按小数点位数取值  
            //取出小数点前和小数点后的数字
            var arr1 = str.split(".", 2);
            //拼接字串
            if (arr1.length == 1) {
                str = arr1[0] + ".";
                //加0
                for (var i = 0; i < index; i++) {
                    str = str + "0"
                }
                str = str + "亿"
                return str
            }
            else {
                //小数点后面有数字，按保留小数点个数来
                if (arr1[1].length < index) {
                    //加0
                    for (var i = arr1[1].length; i < index; i++) {
                        str = str + "0"
                    }
                }
                str = arr1[0] + "." + arr1[1].substring(0, index) + "亿";
                return str
            }
        }
    }
    //    //依据宽度截断字符
    public static stringEllipsis(szText: string, sizeFont: number, maxWidth: number): string {
        if (!szText) {
            return "";
        }

        //当前字符长度
        var currentLen: number = 0;
        //截断结果
        var strReault: string = "…";

        //计算中文和英文宽度
        var length = 0;

        //完成判断
        var bOK = false;
        for (var i = 0; i < szText.length; i++) {
            var cur = szText.charCodeAt(i)
            if (cur > 255) {
                currentLen = currentLen + sizeFont;
            }
            else {
                currentLen = currentLen + sizeFont * 0.6  //英文数字为字体大小的0.6倍
            }
            length += 1;

            if (length == szText.length)//如果已经到了末尾，不加后缀
            {
                break;
            }

            if (currentLen >= maxWidth - sizeFont) {
                bOK = true;
                break;
            }
        }

        if (length != 0) {
            strReault = szText.substring(0, length);
            if (bOK) {
                strReault = strReault + "…";
            }
        }
        return strReault;
    }
    //    //计算字符串的长度(creator 貌似没法实时获取宽度)
    public static getLaberLenth(szText: string, sizeFont: number): number {
        var length = 0;
        var i = 0;

        for (var i = 0; i < szText.length; i++) {
            var valueNumber = szText.charCodeAt(i);
            if (valueNumber > 255) //中文
            {
                length += sizeFont;
            }
            else {
                length += sizeFont * 0.65;
            }
        }
        return length;
    }
    //    //版本值
    public static VersionValue(p: number, m: number, s: number, b: number): number {
        var v = 0
        if (p != null) {
            v = v ^ (p << 24);
        }
        if (m != null) {
            v = v ^ (p << 16);
        }
        if (s != null) {
            v = v ^ (p << 8);
        }
        if (b != null) {
            v = v ^ p;
        }
        return v
    }
    //    //获取系统时间
    public static formatDateTime(): string {
        var date = new Date();

        var y = date.getFullYear();
        var m = date.getMonth() + 1;
        var strM = m < 10 ? "0" + m : "" + m;
        var d = date.getDate();
        var strD = d < 10 ? "0" + d : "" + d;
        var h = date.getHours();
        var strH = h < 10 ? "0" + h : "" + h;
        var minute = date.getMinutes();
        var strMinute = minute < 10 ? "0" + minute : "" + minute;
        var second = date.getSeconds();
        var strSecond = second < 10 ? "0" + second : "" + second;


        return "" + y + strM + strD + strH + strMinute + strSecond;
    }
    //    //获取月日
    public static formatDateMonthDay(): string {
        var date = new Date();

        var m = date.getMonth() + 1;
        var d = date.getDate();

        return "" + m + "-" + d;
    }
    //    //获取时间（年-月-日 时-分-秒）
    public static formatDateTimeNormal(): string {
        var date = new Date();

        var y = date.getFullYear();
        var m = date.getMonth() + 1;
        var strM = m < 10 ? "0" + m : "" + m;
        var d = date.getDate();
        var strD = d < 10 ? "0" + d : "" + d;
        var h = date.getHours();
        var strH = h < 10 ? "0" + h : "" + h;
        var minute = date.getMinutes();
        var strMinute = minute < 10 ? "0" + minute : "" + minute;
        var second = date.getSeconds();
        var strSecond = second < 10 ? "0" + second : "" + second;


        return y + "-" + strM + "-" + strD + " " + strH + ":" + strMinute + ":" + strSecond;
    }
    public static logcat(content, data = null) {
        //        // LogManager.getInstance().log(content, data);
    }
    //    //获取事件常驻节点 可以考虑把大厅游戏节点分开
    public static getEventCenter(): EventTarget {
        // var node = EventTargetManager.getInstance().ETargetManager;
        // return node;
        return EventTargetManager.getInstance().ETargetManager;
    }
    //    //获取提示语
    public static getToastLayer(): ToastLayer {
        var node = director.getScene().getChildByName("Root2D").getChildByName("ToastLayer");
        if (node) {
            node.setSiblingIndex(999999);
            return node.getComponent(ToastLayer);
        }
        else {
            // create it
        }
        return null
    }
    public static getTipLayer(): Ablic {
        var node = director.getScene().getChildByName("Root2D").getChildByName("TipLayer");
        if (node) {
            node.setSiblingIndex(999999);
            return node.getComponent(Ablic);
        }
        return null
    }
    //    //获取公用框
    //    // public static getTipLayer(): Alert {
    //    //     var node = cc.director.getScene().getChildByName("Alert");
    //    //     if (node) {
    //    //         node.setSiblingIndex(999999);
    //    //         return node.getComponent(Alert);
    //    //     }
    //    //     return null
    //    // }
    //    //获取Hall公用框
    //    // public static getHallTipLayer(): Alert {
    //    //     var node = cc.director.getScene().getChildByName("Alert_Hall");
    //    //     if (node) {
    //    //         node.setSiblingIndex(999999);
    //    //         return node.getComponent(Alert);
    //    //     }
    //    //     return null
    //    // }
    //    //获取Hall公用框
    //    // public static getGXTipLayer(): Alert {
    //    //     var node = cc.director.getScene().getChildByName("Alertgx");
    //    //     if (node) {
    //    //         node.setSiblingIndex(999999);
    //    //         return node.getComponent(Alert);
    //    //     }
    //    //     return null
    //    // }
    private static _resourceSp = null;
    public static set ResourceSp(sp) {
        this._resourceSp = sp;
    }
    public static get ResourceSp() {
        return this._resourceSp;
    }
    //    //小数点显示 score 为目标数字， num 为保留位数
    public static getStrForNumber(score: number, num: number, isCheck: Boolean = false): string {
        if (!isCheck)//为了避免服务器从数据库读取的数据和下发数据有区别
        {
            score = score + 0.00000001;
        }
        var str = score.toFixed(num);

        //判断是否有小数点
        if (-1 == str.indexOf(".")) {
            //没有小数点，返回
            return str;
        }

        //去掉前面的0
        while (true) {
            var length = str.length;
            if (1 == length)//只剩一位返回
            {
                return str;
            }
            //如果第0位是0，而下一位不是小数点，去掉0
            if (0 == str.indexOf("0") && 1 != str.indexOf(".")) {
                str = str.substring(1, length - 1)
            }
            else {
                break;
            }
        }


        //去除末尾的0
        while (true) {
            var length = str.length;
            if (1 == length)//只剩一位返回
            {
                return str;
            }

            //判断是否有小数点
            if (-1 == str.indexOf(".")) {
                //没有小数点，返回
                return str;
            }


            //获取最后一个字符
            var valueNumber = str.charCodeAt(length - 1);
            if (48 == valueNumber) {
                //去掉最后一位
                str = str.substring(0, length - 1)
            }
            else if (46 == valueNumber) {
                //去掉最后一位  是小数点就返回
                str = str.substring(0, length - 1)
                return str; //返回
            }
            else {
                return str
            }
        }
        return str;
    }
    //    //小数点显示 score 为目标数字， num 为保留位数  此函数不做四舍五入，直接去掉尾巴
    public static getStrForNumberFloor(score: number, num: number, isCheck: Boolean = false): string {
        if (!isCheck)//为了避免服务器从数据库读取的数据和下发数据有区别
        {
            score = score + 0.00000001;
        }
        var str: string = Math.floor(score * Math.pow(10, num)) / Math.pow(10, num) + "";
        //判断是否有小数点
        if (-1 == str.indexOf(".")) {
            //没有小数点，返回
            return str;
        }
        //去掉前面的0
        while (true) {
            var length = str.length;
            if (1 == length)//只剩一位返回
            {
                return str;
            }
            //如果第0位是0，而下一位不是小数点，去掉0
            if (0 == str.indexOf("0") && 1 != str.indexOf(".")) {
                str = str.substring(1, length - 1)
            }
            else {
                break;
            }
        }

        //去除末尾的0
        while (true) {
            var length = str.length;
            if (1 == length)//只剩一位返回
            {
                return str;
            }
            //判断是否有小数点
            if (-1 == str.indexOf(".")) {
                //没有小数点，返回
                return str;
            }
            //获取最后一个字符
            var valueNumber = str.charCodeAt(length - 1);
            if (48 == valueNumber) {
                //去掉最后一位
                str = str.substring(0, length - 1)
            }
            else if (46 == valueNumber) {
                //去掉最后一位  是小数点就返回
                str = str.substring(0, length - 1)
                return str; //返回
            }
            else {
                return str
            }
        }
        return str;
    }
    //    //判断密码
    public static checkPassWord(password: string): Boolean {
        var RegxChar = /^[A-Za-z]*$/;
        var RegxNum = /^[0-9]*$/;
        var RegxTag = /^[A-Za-z0-9]*$/;
        var type1 = password.match(RegxChar);
        var type2 = password.match(RegxNum);
        var type3 = password.match(RegxTag);
        if (null == type1 && null == type2 && null != type3) {
            return true;
        }
        else {
            return false;
        }
    }
    //    //分割字符串
    //    //str  要分割的字串
    //    //flag 分割标识
    public static stringSplit(str: string, flag: string): Array<string> {

        //去掉末尾标识
        var length = str.length;
        if (flag == str.charAt(length - 1)) {
            //去掉最后一位
            str = str.substring(0, length - 1)
        }

        var arr = [];
        arr = str.split(flag);

        return arr;
    }
    //    //生成二维码
    public static createQR(ctx: Graphics, url: string, width: number) {
        //        // if (typeof (url) !== 'string') {
        //        //     cc.log('url is not string', url);
        //        //     return;
        //        // }

        //        // let qrcode: QRCode = new QRCode(-1, QRErrorCorrectLevel.H);
        //        // qrcode.addData(url);
        //        // qrcode.make();

        //        // ctx.fillColor = cc.Color.BLACK;

        //        // //块宽高
        //        // let tileW = width / qrcode.getModuleCount();
        //        // let tileH = width / qrcode.getModuleCount();

        //        // // draw in the Graphics
        //        // for (let row = 0; row < qrcode.getModuleCount(); row++) {
        //        //     for (let col = 0; col < qrcode.getModuleCount(); col++) {
        //        //         if (qrcode.isDark(row, col)) {
        //        //             // ctx.fillColor = cc.Color.BLACK;
        //        //             let w = (Math.ceil((col + 1) * tileW) - Math.floor(col * tileW));
        //        //             let h = (Math.ceil((row + 1) * tileW) - Math.floor(row * tileW));
        //        //             ctx.rect(Math.round(col * tileW) - width / 2, Math.round(row * tileH) - width / 2, w, h);
        //        //             ctx.fill();
        //        //         }
        //        //     }
        //        // }
    }
    public static openLayerAction(node: Node, callBack: any = null, sc: number = 1) {
        node.scale = v3(.2, .2, 1);
        AudioPlay.getInstance().playWindowSound(2);
        tween(node)
            .to(.1, { scale: v3(1, 1, 1) })
            .delay(.1)
            .call(() => {
                if (callBack) {
                    callBack()
                }
            })
            .start()
    }
    public static openLayerAction2(node: Node, callBack: any = null, sc: number = 1) {
        node.scale = v3(0.2, 0.2, 0.2);
        var amongScale = 1.1;
        AudioPlay.getInstance().playWindowSound(2);

        tween(node)
            .to(.2, { scale: v3(amongScale, amongScale, amongScale) })
            .to(.2, { scale: v3(sc, sc, sc) })
            .delay(.1)
            .call(() => {
                if (callBack) {
                    callBack()
                }
            })
            .start()
    }
    public static showScrollScore(actionNode, lab_score: Label, curScore, addScore, lCellScore, scrollAllTime = 1, oneTimeMax = 0.1, isUseIcon = true) {
        // var times = Math.floor(addScore / lCellScore);
        // if(lCellScore == 0){
        // cc.log("[showScrollScore]")
        // return
        // }
        // var avrage = lCellScore;
        // var tmpScore = 0;
        // var everyTime = scrollAllTime / times;
        // everyTime = everyTime > oneTimeMax ? oneTimeMax : everyTime;
        // var delTime = 0;
        // for (var i = 0; i < times; i++) {
        // (function (i) {
        // delTime = everyTime * i;
        // var seq = cc.sequence(cc.delayTime(delTime), cc.callFunc(function () {
        // var strDec = "";
        // var arr = avrage.toString().split(".");
        // var length = arr.length > 1 ? arr[1].length : 0;
        // length = length > 2 ? 2 : length;
        // tmpScore = (i + 1) * avrage;
        // strDec = (curScore + tmpScore).toFixed(length);

        //                    //字体编码号错误暂时-代表+
        // if (isUseIcon)
        // {
        // lab_score.string = GlobalUserItem.getCurrentTagStr() + strDec;
        // if (i == times - 1) {
        // var txtGold = GameTool.getGoldText(curScore + addScore);
        // lab_score.string = GlobalUserItem.getCurrentTagStr() + txtGold;
        // }
        // }else
        // {
        // lab_score.string = strDec;
        // if (i == times - 1) {
        // lab_score.string = GameTool.getGoldText(curScore + addScore);
        // }
        // }

        // }, this, null));
        // actionNode.runAction(seq);
        // }.bind(this))(i);
        // }
    }
    //    /*********************************获取资源************************************ */
    //    /*****************************必须是已经预加载的资源*************************** */
    //    //获取单独图片
    public static getSingleSpriteFrame(str: string, bundle = null): SpriteFrame {
        if (bundle) {
            return bundle.get(GlobalLanText.getLoadDir() + "/" + str + "/spriteFrame", SpriteFrame);
        } else {
            return assetManager.resources.get(str);
        }
    }
    // game
    public static getSingleSpriteFrame1(str: string, bundle = null): SpriteFrame {
        if (bundle) {
            return bundle.get("images/" + str + "/spriteFrame", SpriteFrame);
        } else {
            return assetManager.resources.get(str);
        }
    }
    //    // 获取动画
    public static getSkeletonData(name: string, bundle = null): sp.SkeletonData {
        if (bundle) {
            return bundle.get(GlobalLanText.getLoadDir() + "/" + name, sp.SkeletonData)
        } else {
            // return assetManager.resources.get(name, sp.spine.SkeletonData);
            log("[getSkeletonData] error")
            return null
        }
    }
    //    // 获取骨骼动画和图集资源
    public static getDragonAssert(name: string, bundle = null): dragonBones.DragonBonesAsset {
        if (bundle) {
            return bundle.get(GlobalLanText.getLoadDir() + "/" + name, dragonBones.DragonBonesAsset)
        } else {
            return assetManager.resources.get(name, dragonBones.DragonBonesAsset);
        }
    }
    public static getDragonAtlasAssert(name: string, bundle = null): dragonBones.DragonBonesAtlasAsset {
        if (bundle) {
            return bundle.get(GlobalLanText.getLoadDir() + "/" + name, dragonBones.DragonBonesAtlasAsset)
        } else {
            return assetManager.resources.get(name, dragonBones.DragonBonesAtlasAsset);
        }
    }
    //    //获取图集中的图片
    public static getAtlasSpriteFrame(spriteAtlas: string, SpriteFrame: string, bundle = null): SpriteFrame {
        var atlas: SpriteAtlas
        if (bundle) {
            atlas = bundle.get(spriteAtlas, SpriteAtlas);
        } else {
            atlas = assetManager.resources.get(spriteAtlas, SpriteAtlas);
        }
        return atlas.getSpriteFrame(SpriteFrame);
    }
    //    //获取一个预制体
    public static getPrefab(prefabName: string): Prefab {
        var prefabResource: Prefab = assetManager.resources.get(prefabName, Prefab);
        if (!prefabResource) {
            log("加载预制体资源失败", prefabName);
            return null;
        }
        if (!(prefabResource instanceof Prefab)) {
            log('你载入的不是预制资源!');
            return null;
        }
        return prefabResource;
    }
    //    //获取一个预制体节点
    public static getPrefabNode(prefabName: string): Node {
        var prefabResource: Prefab = assetManager.resources.get(prefabName, Prefab);
        if (!prefabResource) {
            log("加载预制体资源失败", prefabName);
            return null;
        }
        if (!(prefabResource instanceof Prefab)) {
            log('你载入的不是预制资源!');
            return null;
        }
        return instantiate(prefabResource);
    }
    //巴西分数缩写
    public static formatNumber(value: number): string {
        if (GlobalLanText.getLanguage() == "Indonesia") {
            if (value >= 1000000000000) {
                return this.formatValue(value, 1000000000000, 'T');
            } else if (value >= 1000000000) {
                return this.formatValue(value, 1000000000, 'B');
            } else if (value >= 1000000) {
                return this.formatValue(value, 1000000, 'M');
            } else if (value >= 1000) {
                return this.formatValue(value, 1000, 'K');
            } else {
                return value.toString(); // 千以下直接返回原数字
            }
        } else {
            return "" + value
        }

        // return value + "";
        // value = 1000000
        // if (value >= 1000000000000) {
        //     return this.formatValue(value, 1000000000000, 'T');
        // } else if (value >= 1000000000) {
        //     return this.formatValue(value, 1000000000, 'B');
        // } else if (value >= 1000000) {
        //     // return this.formatValue(value, 1000000, 'M');
        //     return "" + value
        // } else if (value >= 1000) {
        //     // return this.formatValue(value, 1000, 'K');
        //     return "" + value
        // } else {
        //     return value.toString(); // 千以下直接返回原数字
        // }
    }
    public static formatValue(value: number, divisor: number, suffix: string): string {
        const result = value / divisor;
        let str = result.toString();
        const decimalIndex = str.indexOf('.');
        if (decimalIndex === -1) {
            // 如果是整数
            return result.toFixed(0) + suffix;
        } else {
            // 截取小数点后两位
            let truncated = str.slice(0, decimalIndex + 3);
            return "" + truncated + suffix;
        }
    }

    public static changeNumToWY(mNum): string {
        let mStr: string = "";
        if (mNum >= 100000000) {
            mStr = mNum / 100000000 + "y";
        }
        else if (mNum >= 10000) {
            mStr = mNum / 10000 + "w";
        }
        else {
            mStr = mNum + "";
        }
        return mStr;
    }
    public static getRealNumber(number) {
        // if (number>0) {
        //     return number/10000
        // } else{
        return number
        // }
    }
    public static toFormatStrWY(value: number) {
        let resNum: number = 0;
        let resStr: string = "";
        if (value >= 100000000) {
            resNum = value / 100000000;
            resStr = Math.floor(resNum) + "y";
        }
        else if (value >= 10000) {
            resNum = value / 10000;
            resStr = Math.floor(resNum) + "w";
        }
        else {
            resStr = "" + value;
        }
        return resStr;
    }
    public static toFormatStrWYD(value: number) {
        let resNum: number = 0;
        let resNumStr: string = "";
        let resStr: string = "";
        let mInd: number = 0;

        if (value >= 100000000) {
            resNum = value / 100000000;
            resNumStr = "" + resNum;
            mInd = resNumStr.indexOf(".");
            if (mInd == -1) {
                resStr = resNum.toFixed(2) + "y";
            }
            else {
                resStr = resNumStr.substring(0, mInd + 3) + "y";
            }
        }
        else if (value >= 10000) {
            resNum = value / 10000;
            resNumStr = "" + resNum;
            mInd = resNumStr.indexOf(".");
            if (mInd == -1) {
                resStr = resNum.toFixed(2) + "w";
            }
            else {
                resStr = resNumStr.substring(0, mInd + 3) + "w";
            }
        }
        else {
            resStr = "" + value;
        }
        return resStr;
    }
    public static getScaleRate = function (designSize) {
        //宽高比大于设计，针对全面屏，部分控件放大的比例
        //var designS = cc.view.getDesignResolutionSize();
        //var visibleS = cc.view.getVisibleSize();
        //     var frameSize = Screen.windowSize ;
        //    // var frameSize = cc.view.getFrameSize();
        //     var frameProportion = frameSize.width / frameSize.height;
        //     var designProportion = designSize.width / designSize.height;
        //     frameProportion = parseFloat(frameProportion.toFixed(2));
        //     designProportion = parseFloat(designProportion.toFixed(2));
        //     log("frameProportion:" + frameProportion + " designProportion:" + designProportion);
        //     if (frameProportion > designProportion) {
        //     var scaleRate = frameProportion / designProportion;
        //     return scaleRate;
        //     } else {
        //     return 1;
        //     }
    }
    private m_prot = size(750, 1334);
    private m_lan = size(1334, 750);
    private m_desPait = false;

    public ScreenResize() {
        let tmpSize = view.getDesignResolutionSize().width > view.getDesignResolutionSize().height ? this.m_lan : this.m_prot;
        let wSize = screen.windowSize

        let wd = wSize.width
        let ht = wSize.height
        if ((wd / ht) > tmpSize.width / tmpSize.height) {
            ht = tmpSize.height;
            wd = ht * (wSize.width / wSize.height);
            this.m_desPait = false
        } else {
            wd = tmpSize.width
            ht = wd * (wSize.height / wSize.width);
            this.m_desPait = true
        }
        view.setDesignResolutionSize(wd, ht, this.m_desPait ? ResolutionPolicy.FIXED_WIDTH : ResolutionPolicy.FIXED_HEIGHT)
    }

    public static ScreenResize1(protS: Size, lan: Size) {
        let tmpSize = view.getDesignResolutionSize().width > view.getDesignResolutionSize().height ? lan : protS;
        let wSize = screen.windowSize

        let wd = wSize.width
        let ht = wSize.height
        let m_desPait = false;
        if ((wd / ht) > tmpSize.width / tmpSize.height) {
            ht = tmpSize.height;
            wd = ht * (wSize.width / wSize.height);
            m_desPait = false
        } else {
            wd = tmpSize.width
            ht = wd * (wSize.height / wSize.width);
            m_desPait = true
        }
        view.setDesignResolutionSize(wd, ht, m_desPait ? ResolutionPolicy.FIXED_WIDTH : ResolutionPolicy.FIXED_HEIGHT)
    }

    private static _oldSize: Size = size();
    public static designFit() {
        // var canvasScript = Canvas.instance;
        //    var canvasScript = cc.find("Canvas").getComponent(cc.Canvas);
        // var designSize = Screen.resolution;
        // var scale = ExternalFun.getScaleRate(designSize);

        // if (scale > 1) {
        // canvasScript.fitHeight = true;
        // canvasScript.fitWidth = false;
        // } else {
        // canvasScript.fitHeight = false;
        // canvasScript.fitWidth = true;
        // }

        // view.setOrientation(macro.ORIENTATION_LANDSCAPE)
        // view["updateWindow"]();

        // let winSize = screen.windowSize;
        // if(!ExternalFun._oldSize.equals(winSize)){
        //     let ratio = winSize.width / winSize.height;
        //     let drs = view.getDesignResolutionSize();
        //     let drsRatio = drs.width / drs.height;

        //     if(ratio > drsRatio){
        //         //wider than desgin. fixed height
        //         view.setDesignResolutionSize(1334, 750,ResolutionPolicy.FIXED_HEIGHT);
        //     }
        //     else{
        //         //
        //         view.setDesignResolutionSize(1334, 750, ResolutionPolicy.FIXED_WIDTH);
        //     }
        //     this._oldSize.set(winSize);
        // }

        // view.setDesignResolutionSize(1334, 750, ResolutionPolicy.FIXED_HEIGHT)
        // read from editor


        // const designResolution = settings.querySettings(Settings.Category.SCREEN, 'designResolution');
        // if (designResolution) {
        //     view.setDesignResolutionSize(Number(designResolution.width), Number(designResolution.height),
        //         designResolution.policy || ResolutionPolicy.FIXED_HEIGHT);
        // }

        log("[designFit] screen.windowSize.width", screen.windowSize.width)
        log("[designFit] screen.windowSize.height", screen.windowSize.height)

        log("[designFit] screen.resolution.width", screen.resolution.width)
        log("[designFit] screen.resolution.height", screen.resolution.height)
        // 设置成直接的适配策略
        view.setOrientation(macro.ORIENTATION_LANDSCAPE)
        view.setDesignResolutionSize(1334, 750, ResolutionPolicy.FIXED_HEIGHT);
    }
    private static fullScreenTimer = null;
    private static isReqFullScreen = false;
    public static reqFullScreen() {
        if (MultiPlatform.getInstance().isAndroidH5Platform()) {
            // android webview not use it
            return
        }
        if (ExternalFun.isReqFullScreen) {
            log("[reqFullScreen] already req full Screen")
            return
        }

        // only in mobile
        if (sys.platform == sys.Platform.MOBILE_BROWSER) {
            if (ExternalFun.fullScreenTimer) {
                clearInterval(ExternalFun.fullScreenTimer);
                ExternalFun.fullScreenTimer = null;
            }
            // screen.exitFullScreen()
            // 如果是非全屏下
            log("[reqFullScreen] screen.fullScreen", screen.fullScreen())
            // only once ?
            if (!screen.fullScreen()) {
                // first req fullScreen
                if (screen.supportsFullScreen) {
                    ExternalFun.isReqFullScreen = true
                    view.resizeWithBrowserSize(true)
                    screen.requestFullScreen().then((result) => {
                        log("[reqFullScreen] onFullScreenChange? result", result)
                        // after fullScreen??
                        // ExternalFun.designFit()
                        log("[designFit] reqFullScreen screen.windowSize.width", screen.windowSize.width)
                        log("[designFit] screen.windowSize.height", screen.windowSize.height)

                        log("[designFit] screen.resolution.width", screen.resolution.width)
                        log("[designFit] screen.resolution.height", screen.resolution.height)

                        if (screen.fullScreen()) {
                            if (ExternalFun.fullScreenTimer) {
                                clearInterval(ExternalFun.fullScreenTimer);
                                ExternalFun.fullScreenTimer = null;
                            }
                        }
                        ExternalFun.isReqFullScreen = false
                    }).catch((error1) => {
                        log("[reqFullScreen] onFullScreenChange? error1", error1)
                    })
                }

                // ExternalFun.fullScreenTimer = setInterval(()=>{
                //     log("[reqFullScreen] screen.supportsFullScreen", screen.supportsFullScreen)
                //     if(screen.fullScreen()){
                //         if(ExternalFun.fullScreenTimer){
                //             clearInterval(ExternalFun.fullScreenTimer);
                //             ExternalFun.fullScreenTimer = null;
                //         }
                //         return
                //     }
                //     if(screen.supportsFullScreen){
                //         screen.requestFullScreen().then((result)=>{
                //             log("[reqFullScreen] onFullScreenChange? result", result)
                //             if(screen.fullScreen()){
                //                 if(ExternalFun.fullScreenTimer){
                //                     clearInterval(ExternalFun.fullScreenTimer);
                //                     ExternalFun.fullScreenTimer = null;
                //                 }
                //             }
                //         }).catch((error1)=>{
                //             log("[reqFullScreen] onFullScreenChange? error1", error1)
                //         })
                //     }
                // }, 1000)
            }

        }

    }

    public static enterWebViewGame(info) {
        if (!info) {
            log("[reqGotoNetGamebyMode] not found info check it")
            return
        }
        var gId = Number(info.gameId)
        // let closeUrl = "https://bbm90.com/";

        // closeUrl = "https://game.dopagame.com/tp666lol"
        let closeUrl = window.location.href
        // closeUrl = "‘null’"
        if (sys.isNative && sys.platform == sys.Platform.ANDROID) {
            // android use this
            closeUrl = "https://game.dopagame.com/tp666lol"
        }
        let params = []
        params.push("userId=" + GlobalUserItem.dwUserID);
        params.push("gameId=" + gId);
        params.push("closeUrl=" + closeUrl);

        log("[reqGotoNetGamebyMode] param", JSON.stringify(params))
        // todo
        var self = this;
        let InterfaceName = ""
        if (info.platform == 2) {
            InterfaceName = "/fishing/openGame"
        } else if (info.platform == 3) {
            InterfaceName = "/Funky/Game/LaunchGame"
        }
        log("[enterWebViewGame] info", info)
        SceneManager.getInstance().showWaitLayer(10)
        HttpMgr.getInstance().sendRequest_fastGet(GlobalUserItem.sPayDomain + InterfaceName, params.join("&"), (err, info1) => {
            if (!err && info1) {
                if (info1['code'] == 200) {
                    // to do 横竖屏
                    log("[reqGotoNetGamebyMode]", info1)

                    ExternalFun.getEventCenter().emit("OPEN_WEB_GAME", { urllink: info1["data"], screenType: 2, platform: info.platform, gameId: gId })
                } else {
                    if (info1.code == 44) {
                        ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("before_placing_bet_first_1"))
                    } else {
                        ExternalFun.getToastLayer().showToast(1.5, info1.msg)
                    }
                }
            } else {
                log("[reqGotoNetGamebyMode] error info", info1)
            }
        })
    }
    public static getBaoNetPort(bts: BAO_NET_G_TYPE = BAO_NET_G_TYPE.HORIZONTAL) {
        let retInfo = {}
        switch (PublicDefine.M_G_LAN_COUNTRY) {
            case CONTRY_TAG.INDONESIA:
                if (!PublicDefine.MAIN_URL_IS_TEST) {
                    retInfo["formalIp"] = "wss://gate.winjackpot.club"
                    retInfo["formalHttpIp"] = "https://api.winjackpot.club"
                }
                break;
            case CONTRY_TAG.BRAZIL:
                if (!PublicDefine.MAIN_URL_IS_TEST) {
                    // //巴西横版，竖版正式
                    retInfo["formalIp"] = "wss://gate.bigwin.money"
                    retInfo["formalHttpIp"] = "https://api.bigwin.money"
                }
                break
            case CONTRY_TAG.INDIA:

                break
            default:
                break;
        }

        return retInfo;
    }
    public static getBaoNetLan() {
        switch (PublicDefine.M_G_LAN_COUNTRY) {
            case CONTRY_TAG.INDONESIA:
                return "id"
            case CONTRY_TAG.BRAZIL:
                return "pt";
            default:
                break;
        }
        return ""
    }

    public static initDownLoadInfo(dInfo, dAddress = "") {
        // return
        log("[initDownLoadInfo] dInfo", dInfo)
        log("[initDownLoadInfo] dAddress", dAddress)
        let retInfo = {
            server: "",
            remoteBundles: [],
            bundleVers: {},
        }
        // unuse
        // retInfo.server = dAddress;
        for (let k in dInfo) {
            retInfo.bundleVers[k] = dInfo[k];
            retInfo.remoteBundles.push(k);
            // assetManager.downloader.bundleVers[k] = dInfo[k];
            // assetManager.downloader.remoteBundles.push(k)
        }

        log("[initDownLoadInfo] retInfo", retInfo);
        assetManager.downloader.bundleVers = retInfo.bundleVers;
        assetManager.downloader.remoteBundles = retInfo.remoteBundles;
        assetManager.downloader["_remoteServerAddress"] = dAddress;
    }

    public static enterBaoNetGame(info1, info2) {
        // if(!(sys.platform == sys.Platform.MOBILE_BROWSER || sys.platform == sys.Platform.DESKTOP_BROWSER)){
        //     ExternalFun.getToastLayer().showToast(1.5, "Not support!")
        //     return
        // }
        // no test game
        let mode = "false";
        let url = PublicDefine.MAIN_URL_HEAD1 + "seamless/generateToken"

        // SceneManager.getInstance().showWaitLayer(10)

        HttpMgr.getInstance().sendRequest_fastGet(url, "userId=" + GlobalUserItem.dwUserID, (err, infot) => {
            if (!err && infot) {
                log("[enterBigNetGame] info", infot)
                if (infot.code == 200) {
                    let gameid = info1.gameId + ""
                    // let rgInfo = JSON.parse(infot.data);
                    let rgInfo = infot.data;
                    let vInfoCg = info2["vertical"]
                    let hInfoCg = info2["horizontal"]
                    let vLInfoCg = vInfoCg[ExternalFun.getBaoNetLan()];
                    let hLInfoCg = hInfoCg[ExternalFun.getBaoNetLan()];

                    log("[enterBigNetGame][rgInfo]", rgInfo)
                    let verticalConfig = {
                        testIp: vLInfoCg["ip"] || "wss://api.pragmaticalplay.com",
                        testHttpIp: vLInfoCg["httpIp"] || "https://api.pragmaticalplay.com",
                        testRemoteIp: vInfoCg["remoteIp"] || "https://backend.bitrs.club/api/uploads/file/static/LG_FileList",
                        testRemoteRoot: vInfoCg["remoteRoot"] || "win-365",
                        // 正式
                        formalIp: vLInfoCg["ip"] || "wss://gate.bigwin.money",
                        formalHttpIp: vLInfoCg["httpIp"] || "https://api.bigwin.money",

                        formalRemoteIp: vInfoCg["remoteIp"] || "https://d17e1ec0sizu6.cloudfront.net/LG_FileList",
                        formalRemoteRoot: vInfoCg["remoteRoot"] || "win-365",
                        bundleKey: vInfoCg["bundleKey"] || "lg_public",
                        screenType: 0
                    }

                    let horizontalConfig = {
                        testIp: hLInfoCg["ip"] || "wss://api.dopagame.com",
                        testHttpIp: hLInfoCg["httpIp"] || "https://api.dopagame.com",

                        formalIp: hLInfoCg["ip"] || "wss://gate.bigwin.money",
                        formalHttpIp: hLInfoCg["httpIp"] || "https://api.bigwin.money",

                        bundleKey: hInfoCg["bundleKey"] || "public",
                        screenType: 1
                    }
                    if (sys.isBrowser) {
                        // let hInfo = ExternalFun.getBaoNetPort(BAO_NET_G_TYPE.HORIZONTAL);
                        // if (Object.keys(hInfo).length > 0) {
                        //     horizontalConfig.formalIp = hInfo["formalIp"] ? hInfo["formalIp"] : horizontalConfig.formalIp
                        //     horizontalConfig.formalHttpIp = hInfo["formalHttpIp"] ? hInfo["formalHttpIp"] : horizontalConfig.formalHttpIp
                        // }

                        // let vInfo = ExternalFun.getBaoNetPort(BAO_NET_G_TYPE.VERTICAL);
                        // if (Object.keys(vInfo).length > 0) {
                        //     verticalConfig.formalIp = vInfo["formalIp"] ? vInfo["formalIp"] : verticalConfig.formalIp
                        //     verticalConfig.formalHttpIp = vInfo["formalHttpIp"] ? vInfo["formalHttpIp"] : verticalConfig.formalHttpIp
                        // }
                        ExternalFun.initDownLoadInfo(info2["web"], info2["server"]["web"])
                    }

                    if (sys.platform == sys.Platform.ANDROID) {
                        // horizontalConfig.testIp = "wss://api.dopagame.com"
                        // horizontalConfig.testHttpIp = "https://api.dopagame.com"

                        // verticalConfig.testIp = "wss://api.pragmaticalplay.com"
                        // verticalConfig.testHttpIp = "https://api.pragmaticalplay.com"
                        // verticalConfig.testRemoteIp = "https://backend.bitrs.club/api/uploads/file/static/LG_FileList"

                        // verticalConfig.formalRemoteIp = "https://d17e1ec0sizu6.cloudfront.net/LG_FileList"
                        ExternalFun.initDownLoadInfo(info2["android"], info2["server"]["android"])
                    }

                    // let config = {};
                    // config["18"] = config["19"] = config["23"] = config["24"] = config["29"] = config["43"] = config["46"] = config["57"] = verticalConfig;

                    let info = horizontalConfig;
                    if (vInfoCg["ids"].includes(Number(gameid))) {
                        info = verticalConfig
                    }
                    // if(info.screenType == 0){
                    //     view.setOrientation(macro.ORIENTATION_PORTRAIT)
                    // }
                    // https://lgame.bigwin.money
                    let retConfigIp = {
                        ip: info.formalIp,
                        httpip: info.formalHttpIp,
                        remoteip: info["formalRemoteIp"],
                        remoteRoot: info["formalRemoteRoot"]
                    }
                    if (PublicDefine.MAIN_URL_IS_TEST) {
                        retConfigIp.ip = info.testIp
                        retConfigIp.httpip = info.testHttpIp
                        retConfigIp.remoteip = info["testRemoteIp"]
                        retConfigIp.remoteRoot = info["testRemoteRoot"]
                    }

                    assetManager.getBundle("Hall").loadScene("Hall", function (erro: Error, lobby: SceneAsset) {
                        let json = {
                            token: rgInfo.token,
                            platform: rgInfo.agent,
                            game_id: gameid,
                            lobbyScene: lobby,
                            ip: retConfigIp.ip,
                            httpIp: retConfigIp.httpip,
                            remoteIp: retConfigIp.remoteip,
                            remoteRoot: retConfigIp.remoteRoot,
                            language: ExternalFun.getBaoNetLan(),
                            bet: 0.05
                        }
                        if (mode == "true") {
                            json["demo"] = mode;
                        }

                        // let json = {
                        //     ip:"wss://api.dopagame.com",
                        //     httpIp:"https://api.dopagame.com",
                        //     token:info.data,
                        //     platform:"JJ001",
                        //     game_id:gameid,
                        //     lobbyScene:lobby,
                        //     demo:mode
                        // };

                        log("[enterBaoNetGame] json:", json);
                        log("[enterBaoNetGame] platform", json.platform)
                        log("[enterBaoNetGame] token", json.token)
                        let bundleKey = info.bundleKey;
                        log("[assetManager.downloader.remoteBundles]", assetManager.downloader.remoteBundles)
                        log("[assetManager.downloader.bundleVers]", assetManager.downloader.bundleVers)
                        log("[assetManager.downloader.remoteServerAddress]", assetManager.downloader.remoteServerAddress)
                        assetManager.loadBundle(bundleKey, async function (erro: Error, bundle: AssetManager.Bundle) {
                            if (!erro) {
                                window["&&_StartJson"] = json;
                                AudioPlay.getInstance().stopMusic()
                                log("[assetManager.downloader.remoteServerAddress]1", assetManager.downloader.remoteServerAddress)
                                bundle.loadScene(bundleKey, function (erro: Error, scene: SceneAsset) {
                                    SceneManager.getInstance().hideWaitLayer()
                                    if (!erro) {
                                        director.runScene(scene);
                                    }
                                });
                            }
                        });
                    });
                } else {
                    if (infot.msg)
                        ExternalFun.getToastLayer().showToast(2, infot.msg)
                }

            } else {
                ExternalFun.getToastLayer().showToast(1.5, "Get Token Error!")
                SceneManager.getInstance().hideWaitLayer()
            }
        })
    }

    public static mainCamera: Camera = null;


    //    // 0:无需更新 1:有更新
    public static compareVersion(version, minVersion) {
        let ver1 = version.split('.');
        let ver2 = minVersion.split('.');
        if (ver1.length != ver2.length) {
            return 1;
        }
        for (let i = 0; i < ver1.length; i++) {
            let ve1 = parseInt(ver1[i]);
            let ve2 = parseInt(ver2[i]);
            if (ve2 > ve1) {
                return 1;
            }
        }
        return 0;
    }
    public static getUpdateType(oldVersion, newVersion) {
        // if (oldVersion == newVersion) {
        // return 2;
        // }
        // var updateType;//0普通更新，1热更新
        // var arrOld = oldVersion.split(".");
        // var arrNew = newVersion.split(".");
        // for (var i = 0; i < arrOld.length; i++) {
        // var oldV = arrOld[i];
        // var newV = arrNew[i];
        // oldV = parseInt(oldV);
        // newV = parseInt(newV);
        // if (oldV < newV) {
        // if (i == 0 || i == 1) {
        // updateType = 0;
        // cc.log("typpp0")
        // }
        // else if (i == 2 || i == 3) {
        // updateType = 1;
        // cc.log("typpp1");
        // }
        // break;
        // }
        // else if (oldV == newV) {
        // updateType = 2;
        // }
        // else {
        //                //不需要更新
        // updateType = 3;
        // break;
        // }
        // }
        // return updateType;
    }
    public static sortHeigh(data) {
        // let keys = Object.keys(data);
        // var arr = [];
        // for (var i in keys) {
        // arr.push(keys[i]);
        // }
        // var tmp = Object.create(null);
        // arr.sort(function (a, b): number {
        // if (a > b) {
        // return 1;
        // } else {
        // return -1;
        // }

        // })
        // for (let i = 0; i < arr.length; i++) {
        // tmp[arr[i]] = data[arr[i]];
        // }
        // return tmp;
    }
    public static getBigfunSin(data) {
        // var str = "";
        // var key = GlobalUserItem.bigFunKey;
        // var data = this.sortHeigh(data);
        // if (data) {
        // for (let k in data) {
        // if (str != "?") {
        // str += "&";
        // }
        // str += k + "=" + data[k];
        // }
        //            //_url += encodeURI(str);
        // }
        // str += "&key=" + key;
        // str = str.substringing(1, str.length);
        // var md5clone = new md5();
        // var sign = md5clone.md5toLowerCase(str);
        // return sign;
    }
    public static CalculationTimeInterval(time) {
        let returnTime;
        if (time < 1) {
            returnTime = "0-1"
        } else if (time >= 1 && time < 2) {
            returnTime = "1-2"
        } else if (time >= 2 && time < 3) {
            returnTime = "2-3"
        } else if (time >= 3 && time < 5) {
            returnTime = "3-5"
        } else if (time >= 5 && time < 10) {
            returnTime = "5-10"
        } else if (time >= 10 && time < 15) {
            returnTime = "10-15"
        } else if (time >= 15 && time < 20) {
            returnTime = "15-20"
        } else if (time >= 20) {
            returnTime = "20+"
        }
        return returnTime;
    }
    //    //cardout_time
    public static CalculationTimeIntervalC(oldTime) {
        // if (oldTime) {
        // let time = (new Date().getTime() - oldTime.getTime()) / 1000
        // let returnTime;
        // if (time < 5) {
        // returnTime = "0-5"
        // } else if (time >= 5 && time < 10) {
        // returnTime = "6-10"
        // } else if (time >= 10 && time < 15) {
        // returnTime = "11-15"
        // } else if (time >= 15) {
        // returnTime = "15+"
        // }
        // cc.log("CalculationTimeIntervalC", returnTime)
        // return returnTime;
        // } else {
        // return "-1"
        // }
    }
    //    //cardout_time
    public static CalculationStayTime(oldTime) {
        if (oldTime) {
            let time = (new Date().getTime() - oldTime.getTime()) / 1000
            let returnTime;
            if (time <= 30) {
                returnTime = "0-30"
            } else if (time > 30 && time <= 60) {
                returnTime = "31-60"
            } else if (time > 60 && time <= 90) {
                returnTime = "61-90"
            } else if (time > 90 && time <= 120) {
                returnTime = "91-120"
            } else if (time > 120 && time <= 300) {
                returnTime = "121-300"
            } else if (time > 300) {
                returnTime = "300+"
            }
            log("CalculationPlayTime", returnTime)
            return returnTime;
        } else {
            return "-1"
        }
    }
    //    //cardout_time
    public static CalculationGameNumber(gnumber) {
        // if (gnumber) {
        // let returnNumber;
        // if (gnumber <= 5) {
        // returnNumber = gnumber + ""
        // } else if (gnumber > 5 && gnumber <= 10) {
        // returnNumber = "6-10"
        // } else if (gnumber > 10 && gnumber <= 20) {
        // returnNumber = "11-20"
        // } else if (gnumber > 20 && gnumber <= 50) {
        // returnNumber = "21-50"
        // } else if (gnumber > 50 && gnumber <= 100) {
        // returnNumber = "51-100"
        // } else if (gnumber > 100 && gnumber <= 300) {
        // returnNumber = "101-300"
        // } else if (gnumber > 300) {
        // returnNumber = "300+"
        // }
        // cc.log("CalculationGameNumber", returnNumber)

        // return returnNumber;
        // } else {
        // return "-1"
        // }
    }
    //    //play_time
    public static CalculationPlayTime(oldTime) {
        // if (oldTime) {
        // let time = (new Date().getTime() - oldTime.getTime()) / 1000
        // let returnTime;
        // if (time <= 30) {
        // returnTime = "0-30"
        // } else if (time > 30 && time <= 60) {
        // returnTime = "31-60"
        // } else if (time > 60 && time <= 90) {
        // returnTime = "61-90"
        // } else if (time > 90) {
        // returnTime = "90+"
        // }
        // cc.log("CalculationPlayTime", returnTime)
        // return returnTime;
        // } else {
        // return "-1"
        // }
    }
    private static m_gName = {
        101: "teenpatti",
        353: "Rummy",
        354: "AndarBahar",
        119: "FruitSlot",
        10007: "FruitSlo",
        103: "ZeusSlot",
        3017: "OLYMPUS",
        5007: "GOLDCOW",
        3014: "FRUIT9X",
        5006: "GOLDTIGER",
        5002: "FRUITSL",
        3020: "HALLOWEEN",
        5004: "AZTEC",
        3018: "TREASURE",
        3016: "FOOTBALL",
        3015: "CRASH",
    }
    public static getGname(mskid = 0) {
        return ExternalFun.m_gName[Number(mskid)] || ""
    }

    private static m_gName1 = {
        101: "teenpatti",
        353: "Rummy",
        354: "AndarBahar",
        119: "SlotScene",
        10007: "FruitSlo",
        103: "ZeusSlot",
        3017: "Olympus",
        5007: "GoldCow",
        3014: "Fruit9x",
        5006: "GoldTiger",
        5002: "FruitSL",
        3020: "Halloween",
        5004: "Aztec",
        3018: "Treasure",
        3016: "FootBall",
        3015: "crash",
    }

    public static GetSceneName(mskid = 0) {
        return ExternalFun.m_gName1[Number(mskid)] || ""
    }

    public static GetGameName(gameName) {
        let gameString;
        if (typeof (gameName) === "number") {
            gameName = gameName.toString()
        }
        switch (gameName) {
            case "0":
                gameString = "Plaza";
                break;
            case "10200004":
                gameString = "TeenPatti";
                break;
            case "10200005":
                gameString = "TeenPatti_Blind";
                break;
            case "10200006":
                gameString = "TPJoker";
                break;
            case "10200007":
                gameString = "TPAK47";
                break;
            case "10200008":
                gameString = "TPShortcard";
                break;
            case "10100005":
                gameString = "CallBreak";
                break;
            case "10100006":
                gameString = "Rummy";
                break;
            case "354":
                gameString = "AndarBahar";
                break;
            case "AndarBahar":
                gameString = "AndarBahar";
                break;
            case "TPWar":
                gameString = "TPWar";
                break;
            case "20100002":
                gameString = "TPWar";
                break;
            case "119":
                gameString = "SlotScene";
                break;
            case "119":
                gameString = "ZeusScene";
                break;
            case "TeenPatti":
                gameString = "teenpatti";
                break;
            default:
                gameString = "unknow";
                break;
        }
        return gameString;

    }
    public static GetGameBigName(gameName) {
        let gameString;
        if (typeof (gameName) === "number") {
            gameName = gameName.toString()
        }
        switch (gameName) {
            case "10001":
                gameString = "TP";
                break;
            case "10002":
                gameString = "Rummy";
                break;
            case "10003":
                gameString = "AB";
                break;
            case "10004":
                gameString = "CB";
                break;
            case "10005":
                gameString = "TPWar";
                break;
            case "10006":
                gameString = "TCowboy";
                break;

            default:
                gameString = "unknow";
                break;
        }
        return gameString;

    }
    //延迟显示
    public static delayDisplayWindow(windowNode: Node, nodeName: string) {
        if (!windowNode) {
            log("[delayDisplayWindow] not found the node")
            return
        }
        return
        for (let i = 0; i < GlobalLanText.delayNodeArr.length; i++) {
            if (nodeName == GlobalLanText.delayNodeArr[i]) {
                return
            }
        }
        GlobalLanText.delayNodeArr.push(nodeName)
        windowNode.active = false
        tween(windowNode)
            .delay(0.5)
            .call(() => {
                windowNode.active = true
            })
            .start()
    }
    // 加载远程图片
    private static loadRemoteSpriteFrame(remoteUrl: string, nodeSprite: Sprite) {
        if (nodeSprite) {
            nodeSprite.spriteFrame = null
        } else {
            return
        }
        assetManager.loadRemote<ImageAsset>(remoteUrl, (err, imageAsset) => {
            if (!err && imageAsset) {
                const spriteFrame = new SpriteFrame();
                const texture = new Texture2D();
                texture.image = imageAsset;
                spriteFrame.texture = texture
                nodeSprite.spriteFrame = spriteFrame
            } else {
                log("[itemCallBack]eeror", err)
            }
        });
    }

    private m_pSprite: { [key: string]: SpriteFrame } = {}
    // 加载远程图片
    public loadRemoteSpriteFrame1(remoteUrl: string, nodeSprite: Sprite = null) {
        if (this.m_pSprite[remoteUrl] && nodeSprite && isValid(nodeSprite, true)) {
            nodeSprite.spriteFrame = this.m_pSprite[remoteUrl];
            return
        }
        // if(nodeSprite){
        //     nodeSprite.spriteFrame = null
        // }else{
        //     return
        // }
        assetManager.loadRemote<ImageAsset>(remoteUrl, (err, imageAsset) => {
            if (!err && imageAsset) {
                const spriteFrame = new SpriteFrame();
                const texture = new Texture2D();
                texture.image = imageAsset;
                spriteFrame.texture = texture
                if (nodeSprite && isValid(nodeSprite, true)) {
                    nodeSprite.spriteFrame = spriteFrame
                }
                this.m_pSprite[remoteUrl] = spriteFrame;
            } else {
                log("[getInstance().loadRemoteSpriteFrame1] error", err)
            }
        });
    }



    //    // add action
    public static playOpenLayerAnimation(node: Node, callback = null) {
        if (!node) {
            log("[playOpenLayerAnimation] not found the node")
            return
        }
        node.setScale(v3(.7, .7, 1))
        tween(node)
            .to(.1, { scale: v3(1, 1, 1) })
            // .to(.5,{scale:1})
            .call(() => {
                if (callback) {
                    callback()
                }
            })
            .start()
    }

    private _spCacheList: { [key: string]: sp.SkeletonData } = {};

    public loadRemoteSkeleton(remoteUrl: string, remoteFileName: string, targetSp: sp.Skeleton, defaultAni: string = "newAnimation", nodeScale: number = null, callBack: any = null) {

        if (!remoteUrl) {
            return;
        }

        if (this._spCacheList[remoteUrl]) {

            if (targetSp && isValid(targetSp, true)) {

                targetSp.skeletonData = this._spCacheList[remoteUrl];

                targetSp.premultipliedAlpha = false;//解决白边问题

                if (nodeScale && targetSp.node) {

                    targetSp.node.setScale(nodeScale, nodeScale);

                }

                if (defaultAni) {
                    log("[loadRemoteSkeleton][remoteUrl]", remoteUrl)
                    targetSp.setAnimation(0, defaultAni, true);
                    if (callBack) {
                        callBack(targetSp.node);
                    }
                }

            }

            return;

        }

        let imgName: string = remoteFileName//remoteUrl.split("/")[remoteUrl.split("/").length - 1];//

        let imageUrl: string = remoteUrl + "/" + imgName + ".png";

        let skeUrl: string = remoteUrl + "/" + imgName + ".json";

        let atlasUrl: string = remoteUrl + "/" + imgName + ".atlas";

        assetManager.loadAny([{ url: atlasUrl, ext: '.atlas' }, { url: skeUrl, ext: '.json' }], (error, assets) => {

            if (error) {

                log("加载远程骨骼动画失败，atlasUrl：" + atlasUrl + "  skeUrl:" + skeUrl);

                return;

            }

            assetManager.loadRemote(imageUrl, (error, imageAsset: ImageAsset) => {

                if (error) {

                    console.log("加载远程骨骼动画图片失败，imageUrl：" + imageUrl);

                    return;

                }

                let asset = new sp.SkeletonData();

                asset.skeletonJson = assets[1];

                asset.atlasText = assets[0];

                let texture = new Texture2D();

                texture.image = imageAsset;

                asset.textures = [texture];

                asset.textureNames = [imgName + '.png'];

                this._spCacheList[remoteUrl] = asset;
                log("[loadRemote] imageUrl", imageUrl)
                if (targetSp && isValid(targetSp, true)) {

                    targetSp.skeletonData = asset;

                    targetSp.premultipliedAlpha = false;//解决白边问题

                    if (nodeScale && targetSp.node) {

                        targetSp.node.setScale(nodeScale, nodeScale);

                    }

                    if (defaultAni) {

                        targetSp.setAnimation(0, defaultAni, true);

                    }

                    if (callBack) {
                        callBack(targetSp.node);
                    }

                }

            });

        });

    }
    // 加载远程Plist
    private _plistCache: { [key: string]: SpriteAtlas } = {};
    public loadRemotePlist(remoteUrl: string, targetSp: Node, name: string) {
        if (this._plistCache[remoteUrl]) {
            if (targetSp && isValid(targetSp, true)) {
                targetSp.getComponent(Sprite).spriteFrame = this._plistCache[remoteUrl].getSpriteFrame(name)
            }
            return
        }
        let plistUrl = remoteUrl + ".plist"
        let pngUrl = remoteUrl + ".png"
        assetManager.loadRemote(plistUrl, (err, asset: Asset) => {
            if (err) {
                log("[loadRemotePlist] error", remoteUrl)
                return
            }
            assetManager.loadRemote(pngUrl, (error, imageAsset: ImageAsset) => {
                if (error) {
                    log("[loadRemotePlist] download error", pngUrl)
                    return
                }

                let sa = ExternalFun.parse(imageAsset, asset)
                if (targetSp && sa.getSpriteFrame(name)) {
                    targetSp.getComponent(Sprite).spriteFrame = sa.getSpriteFrame(name)
                }
            })

        })
    }


    private static parse(atlasFrame: ImageAsset, plist: Asset) {

        let altas = new SpriteAtlas();

        const texture = new Texture2D()

        texture.image = atlasFrame;

        const asset = plist["_file"];

        // log(" plist._file", asset);

        const _frames = altas.spriteFrames;

        for (const key in asset.frames) {

            _frames[key.slice(0, -4)] = ExternalFun.getSpriteFrame(texture, asset, key);

        }

        return altas;

    }

    static getSpriteFrame(texture: Texture2D, atlasPlist: any, imageStr: string) {

        // 获取.plist文件中关于此图的图片信息

        let frameDataObj: any = atlasPlist.frames[imageStr];

        // 图片矩形信息

        let rect = ExternalFun.GetFrameData(frameDataObj.frame);

        // 图片的原始大小

        let size = ExternalFun.GetSizeData(frameDataObj.sourceSize);

        // 图片合图时的裁剪偏移

        let offset = ExternalFun.GetOffsetData(frameDataObj.offset);

        // 创建此图的精灵帧

        const sf = new SpriteFrame();

        sf.reset({ texture, rect, offset, originalSize: size, isRotate: frameDataObj.rotated })

        return sf;

    }

    private static GetFrameData(str: string) {

        // 13是这个rect结构至少要有的字符串长度，例如{{1000,389},{1022,768}}

        if (str.length < 13) {

            log("---解析plist的frame rect，数据错误-----");

            return null;

        }

        let newStr: string = str;

        newStr = newStr.slice(2);

        newStr = newStr.slice(0, newStr.length - 2);

        let newList_0: string[] = newStr.split('},{');

        let newList_1: string[] = newList_0[0].split(",");

        let newList_2: string[] = newList_0[1].split(",");

        if (newList_1.length < 2 || newList_2.length < 2) {

            log("---解析plist的frame rect，字符串数据错误-----");

            return null;

        }

        return new Rect(parseInt(newList_1[0]), parseInt(newList_1[1]), parseInt(newList_2[0]), parseInt(newList_2[1]));

    };

    private static GetSizeData(str: string) {

        // 5是这个size结构至少要有的字符串长度，例如{64,60}

        if (str.length < 5) {

            log("---解析plist的size，数据错误-----");

            return null;

        }

        let newStr: string = str;

        newStr = newStr.slice(1);

        newStr = newStr.slice(0, newStr.length - 1);

        let newList_0: string[] = newStr.split(',');

        if (newList_0.length < 2) {

            log("---解析plist的size，字符串数据错误-----");

            return null;

        }

        return new Size(parseInt(newList_0[0]), parseInt(newList_0[1]));

    };

    private static GetOffsetData(str: string) {

        // 5是这个offset结构至少要有的字符串长度，例如{22,-24}

        if (str.length < 5) {

            log("---解析plist的offset，数据错误-----");

            return null;

        }

        let newStr: string = str;

        newStr = newStr.slice(1);

        newStr = newStr.slice(0, newStr.length - 1);

        let newList_0: string[] = newStr.split(',');

        if (newList_0.length < 2) {

            log("---解析plist的offset，字符串数据错误-----");

            return null;

        }

        return new Vec2(parseInt(newList_0[0]), parseInt(newList_0[1]));

    };

    /**
    * 二阶贝塞尔曲线运动
    * @param target 目标
    * @param duration 时间
    * @param c1 起始点
    * @param c2 控制点
    * @param to 终点
    * @param opts 自定义选项
    * @returns
    /** */
    public static bezierTo(target: any, duration: number, c1: Vec3, c2: Vec3, to: Vec3, opts: any = null) {
        opts = opts || Object.create(null);
        let twoBezier = (t: number, p1: Vec3, cp: Vec3, p2: Vec3) => {
            let x = (1 - t) * (1 - t) * p1.x + 2 * t * (1 - t) * cp.x + t * t * p2.x;
            let y = (1 - t) * (1 - t) * p1.y + 2 * t * (1 - t) * cp.y + t * t * p2.y;
            return v3(x, y, 0);
        };
        opts.onUpdate = (arg: Vec3, ratio: number) => {
            target.position = twoBezier(ratio, c1, c2, to);
        };
        return tween(target).to(duration, {}, opts);
    }
    public static checkNodeInMem(node: Node) {
        if (node && isValid(node, true)) {
            return true
        }
        log("[checkNodeInMem] not found the node check it")
        return false;
    }

    public static releaseRes(bName: string, bPath: string = "") {
        let rBd = assetManager.getBundle(bName)
        if (rBd) {
            let reInfo = rBd.getDirWithPath(bPath)
            if (reInfo) {
                reInfo.forEach((vr) => {
                    // log("[tangligen] releaseRes type", vr.ctor.name)
                    // log("[tangligen] releaseRes vr.path", vr.path)
                    rBd.release(vr.path, vr.ctor)
                })
                // log("[releaseRes] bPath", bPath)
            }
        } else {
            log("[releaseRes] not found bundle", bName)
        }
    }

    private static _SpriteCacheMap: Map<string, SpriteAtlas> = new Map();

    public static setSpriteCacheToMap(sKey: string, sp: SpriteAtlas) {
        log("[setSpriteCacheToMap] sKey", sKey)
        ExternalFun._SpriteCacheMap.set(sKey, sp);
    }

    public static getSpriteCache(key): SpriteAtlas {
        return ExternalFun._SpriteCacheMap.get(key);
    }
}



/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
// import { MyByteArray } from "../MyByteArray";
// import { ToastLayer } from "../Client/ToastLayer";
// import { AudioPlay } from "./AudioPlay";
// // import { Alert } from "../publicView/Alert"
// import { md5 } from "../External/md5";
// import { EventTargetManager } from "../Model/EventTargetManager"
// import GameTool from "../Game/GameTool";
// import { GlobalUserItem } from "../Model/GlobalUserItem";
// import { Ablic } from "../anulic/Ablic";
// import { builtinModules } from "module";
// // import {WindowAction,TYPE_WINDOW_ACTION} from "./WindowAction";
//
// export class ExternalFun {
//
//     public static defColor: string = "";
//     public static defSprite: string = "";
//
//     //长度为4的数组获取一个4字节的数
//     public static bit(arr: Array<number>): number {
//         // cc.log((arr[0] << 24) + (arr[1] << 16) + (arr[2] << 8) + arr[3]);
//         return (arr[0] << 24) + (arr[1] << 16) + (arr[2] << 8) + arr[3];
//     }
//
//     // public static getWindowAction():WindowAction{
//     //     return WindowAction.getInstance();
//     // }
//     //获取一个预制体节点
//     public static getBundlePrefabNode(bundle: cc.AssetManager.Bundle, prefabName: string): cc.Node {
//         var prefabResource: cc.Prefab = bundle.get("images/" + prefabName, cc.Prefab);
//         if (!prefabResource) {
//             cc.log("加载预制体资源失败", "images/" + prefabName);
//             return;
//         }
//         if (!(prefabResource instanceof cc.Prefab)) {
//             cc.log('你载入的不是预制资源!');
//             return;
//         }
//         return cc.instantiate(prefabResource);
//     }
//
//
//     //把数字以万，亿标识，index为保留小数点后几位
//     public static formatScoreText(llScore: number, index: number): string {
//         var str: string = "";
//         if (llScore < 10000) {
//             str = str + llScore
//             return str
//         }
//         else if (llScore < 100000000) {
//             //先除以10000
//             str = str + llScore / 10000;
//             //按小数点位数取值
//             //取出小数点前和小数点后的数字
//             var arr1 = str.split(".", 2);
//             //拼接字串
//             if (arr1.length == 1) {
//                 str = arr1[0] + ".";
//                 //加0
//                 for (var i = 0; i < index; i++) {
//                     str = str + "0"
//                 }
//                 str = str + "万"
//                 return str
//             }
//             else {
//                 //小数点后面有数字，按保留小数点个数来
//                 if (arr1[1].length < index) {
//                     //加0
//                     for (var i = arr1[1].length; i < index; i++) {
//                         str = str + "0"
//                     }
//                 }
//                 str = arr1[0] + "." + arr1[1].substringing(0, index) + "万";
//                 return str
//             }
//         }
//         else {
//             //先除以100000000
//             str = str + llScore / 100000000;
//             //按小数点位数取值
//             //取出小数点前和小数点后的数字
//             var arr1 = str.split(".", 2);
//             //拼接字串
//             if (arr1.length == 1) {
//                 str = arr1[0] + ".";
//                 //加0
//                 for (var i = 0; i < index; i++) {
//                     str = str + "0"
//                 }
//                 str = str + "亿"
//                 return str
//             }
//             else {
//                 //小数点后面有数字，按保留小数点个数来
//                 if (arr1[1].length < index) {
//                     //加0
//                     for (var i = arr1[1].length; i < index; i++) {
//                         str = str + "0"
//                     }
//                 }
//                 str = arr1[0] + "." + arr1[1].substringing(0, index) + "亿";
//                 return str
//             }
//         }
//     }
//
//
//     //依据宽度截断字符
//     public static stringEllipsis(szText: string, sizeFont: number, maxWidth: number): string {
//         if (!szText) {
//             return "";
//         }
//
//         //当前字符长度
//         var currentLen: number = 0;
//         //截断结果
//         var strReault: string = "…";
//
//         //计算中文和英文宽度
//         var length = 0;
//
//         //完成判断
//         var bOK = false;
//         for (var i = 0; i < szText.length; i++) {
//             var cur = szText.charCodeAt(i)
//             if (cur > 255) {
//                 currentLen = currentLen + sizeFont;
//             }
//             else {
//                 currentLen = currentLen + sizeFont * 0.6  //英文数字为字体大小的0.6倍
//             }
//             length += 1;
//
//             if (length == szText.length)//如果已经到了末尾，不加后缀
//             {
//                 break;
//             }
//
//             if (currentLen >= maxWidth - sizeFont) {
//                 bOK = true;
//                 break;
//             }
//         }
//
//         if (length != 0) {
//             strReault = szText.substring(0, length);
//             if (bOK) {
//                 strReault = strReault + "…";
//             }
//         }
//         return strReault;
//     }
//
//     //计算字符串的长度(creator 貌似没法实时获取宽度)
//     public static getLaberLenth(szText: string, sizeFont: number): number {
//         var length = 0;
//         var i = 0;
//
//         for (var i = 0; i < szText.length; i++) {
//             var valueNumber = szText.charCodeAt(i);
//             if (valueNumber > 255) //中文
//             {
//                 length += sizeFont;
//             }
//             else {
//                 length += sizeFont * 0.65;
//             }
//         }
//         return length;
//     }
//
//     //版本值
//     public static VersionValue(p: number, m: number, s: number, b: number): number {
//         var v = 0
//         if (p != null) {
//             v = v ^ (p << 24);
//         }
//         if (m != null) {
//             v = v ^ (p << 16);
//         }
//         if (s != null) {
//             v = v ^ (p << 8);
//         }
//         if (b != null) {
//             v = v ^ p;
//         }
//         return v
//     }
//
//     //获取系统时间
//     public static formatDateTime(): string {
//         var date = new Date();
//
//         var y = date.getFullYear();
//         var m = date.getMonth() + 1;
//         var strM = m < 10 ? "0" + m : "" + m;
//         var d = date.getDate();
//         var strD = d < 10 ? "0" + d : "" + d;
//         var h = date.getHours();
//         var strH = h < 10 ? "0" + h : "" + h;
//         var minute = date.getMinutes();
//         var strMinute = minute < 10 ? "0" + minute : "" + minute;
//         var second = date.getSeconds();
//         var strSecond = second < 10 ? "0" + second : "" + second;
//
//
//         return "" + y + strM + strD + strH + strMinute + strSecond;
//     }
//     //获取月日
//     public static formatDateMonthDay(): string {
//         var date = new Date();
//
//         var m = date.getMonth() + 1;
//         var d = date.getDate();
//
//         return "" + m + "-" + d;
//     }
//     //获取时间（年-月-日 时-分-秒）
//     public static formatDateTimeNormal(): string {
//         var date = new Date();
//
//         var y = date.getFullYear();
//         var m = date.getMonth() + 1;
//         var strM = m < 10 ? "0" + m : "" + m;
//         var d = date.getDate();
//         var strD = d < 10 ? "0" + d : "" + d;
//         var h = date.getHours();
//         var strH = h < 10 ? "0" + h : "" + h;
//         var minute = date.getMinutes();
//         var strMinute = minute < 10 ? "0" + minute : "" + minute;
//         var second = date.getSeconds();
//         var strSecond = second < 10 ? "0" + second : "" + second;
//
//
//         return y + "-" + strM + "-" + strD + " " + strH + ":" + strMinute + ":" + strSecond;
//     }
//
//     public static logcat(content, data = null) {
//         // LogManager.getInstance().log(content, data);
//     }
//
//     //获取事件常驻节点 可以考虑把大厅游戏节点分开
//     public static getEventCenter(): cc.EventTarget {
//         var node = EventTargetManager.getInstance().ETargetManager;
//         return node;
//     }
//
//     //获取提示语
//     public static getToastLayer(): ToastLayer {
//         var node = cc.director.getScene().getChildByName("ToastLayer");
//         if (node) {
//             node.setSiblingIndex(999999);
//             return node.getComponent(ToastLayer);
//         }
//         return null
//     }
//
//     public static getTipLayer(): Ablic {
//         var node = cc.director.getScene().getChildByName("alertgd");
//         if (node) {
//             node.setSiblingIndex(999999);
//             return node.getComponent(Ablic);
//         }
//         return null
//     }
//
//     //获取公用框
//     // public static getTipLayer(): Alert {
//     //     var node = cc.director.getScene().getChildByName("Alert");
//     //     if (node) {
//     //         node.setSiblingIndex(999999);
//     //         return node.getComponent(Alert);
//     //     }
//     //     return null
//     // }
//     //获取Hall公用框
//     // public static getHallTipLayer(): Alert {
//     //     var node = cc.director.getScene().getChildByName("Alert_Hall");
//     //     if (node) {
//     //         node.setSiblingIndex(999999);
//     //         return node.getComponent(Alert);
//     //     }
//     //     return null
//     // }
//
//     //获取Hall公用框
//     // public static getGXTipLayer(): Alert {
//     //     var node = cc.director.getScene().getChildByName("Alertgx");
//     //     if (node) {
//     //         node.setSiblingIndex(999999);
//     //         return node.getComponent(Alert);
//     //     }
//     //     return null
//     // }
//
//     private static _resourceSp = null;
//     public static set ResourceSp(sp) {
//         this._resourceSp = sp;
//     }
//     public static get ResourceSp() {
//         return this._resourceSp;
//     }
//
//     //小数点显示 score 为目标数字， num 为保留位数
//     public static getStrForNumber(score: number, num: number, isCheck: Boolean = false): string {
//         if (!isCheck)//为了避免服务器从数据库读取的数据和下发数据有区别
//         {
//             score = score + 0.00000001;
//         }
//         var str = score.toFixed(num);
//
//         //判断是否有小数点
//         if (-1 == str.indexOf(".")) {
//             //没有小数点，返回
//             return str;
//         }
//
//         //去掉前面的0
//         while (true) {
//             var length = str.length;
//             if (1 == length)//只剩一位返回
//             {
//                 return str;
//             }
//             //如果第0位是0，而下一位不是小数点，去掉0
//             if (0 == str.indexOf("0") && 1 != str.indexOf(".")) {
//                 str = str.substring(1, length - 1)
//             }
//             else {
//                 break;
//             }
//         }
//
//
//         //去除末尾的0
//         while (true) {
//             var length = str.length;
//             if (1 == length)//只剩一位返回
//             {
//                 return str;
//             }
//
//             //判断是否有小数点
//             if (-1 == str.indexOf(".")) {
//                 //没有小数点，返回
//                 return str;
//             }
//
//
//             //获取最后一个字符
//             var valueNumber = str.charCodeAt(length - 1);
//             if (48 == valueNumber) {
//                 //去掉最后一位
//                 str = str.substring(0, length - 1)
//             }
//             else if (46 == valueNumber) {
//                 //去掉最后一位  是小数点就返回
//                 str = str.substring(0, length - 1)
//                 return str; //返回
//             }
//             else {
//                 return str
//             }
//         }
//         return str;
//     }
//
//     //小数点显示 score 为目标数字， num 为保留位数  此函数不做四舍五入，直接去掉尾巴
//     public static getStrForNumberFloor(score: number, num: number, isCheck: Boolean = false): string {
//         if (!isCheck)//为了避免服务器从数据库读取的数据和下发数据有区别
//         {
//             score = score + 0.00000001;
//         }
//         var str = Math.floor(score * Math.pow(10, num)) / Math.pow(10, num) + "";
//         //判断是否有小数点
//         if (-1 == str.indexOf(".")) {
//             //没有小数点，返回
//             return str;
//         }
//         //去掉前面的0
//         while (true) {
//             var length = str.length;
//             if (1 == length)//只剩一位返回
//             {
//                 return str;
//             }
//             //如果第0位是0，而下一位不是小数点，去掉0
//             if (0 == str.indexOf("0") && 1 != str.indexOf(".")) {
//                 str = str.substring(1, length - 1)
//             }
//             else {
//                 break;
//             }
//         }
//
//         //去除末尾的0
//         while (true) {
//             var length = str.length;
//             if (1 == length)//只剩一位返回
//             {
//                 return str;
//             }
//             //判断是否有小数点
//             if (-1 == str.indexOf(".")) {
//                 //没有小数点，返回
//                 return str;
//             }
//             //获取最后一个字符
//             var valueNumber = str.charCodeAt(length - 1);
//             if (48 == valueNumber) {
//                 //去掉最后一位
//                 str = str.substring(0, length - 1)
//             }
//             else if (46 == valueNumber) {
//                 //去掉最后一位  是小数点就返回
//                 str = str.substring(0, length - 1)
//                 return str; //返回
//             }
//             else {
//                 return str
//             }
//         }
//         return str;
//     }
//
//     //判断密码
//     public static checkPassWord(password: string): Boolean {
//         var RegxChar = /^[A-Za-z]*$/;
//         var RegxNum = /^[0-9]*$/;
//         var RegxTag = /^[A-Za-z0-9]*$/;
//         var type1 = password.match(RegxChar);
//         var type2 = password.match(RegxNum);
//         var type3 = password.match(RegxTag);
//         if (null == type1 && null == type2 && null != type3) {
//             return true;
//         }
//         else {
//             return false;
//         }
//     }
//
//     //分割字符串
//     //str  要分割的字串
//     //flag 分割标识
//     public static stringSplit(str: string, flag: string): Array<string> {
//
//         //去掉末尾标识
//         var length = str.length;
//         if (flag == str.charAt(length - 1)) {
//             //去掉最后一位
//             str = str.substring(0, length - 1)
//         }
//
//         var arr = [];
//         arr = str.split(flag);
//
//         return arr;
//     }
//
//     //生成二维码
//     public static createQR(ctx: cc.Graphics, url: string, width: number) {
//         // if (typeof (url) !== 'string') {
//         //     cc.log('url is not string', url);
//         //     return;
//         // }
//
//         // let qrcode: QRCode = new QRCode(-1, QRErrorCorrectLevel.H);
//         // qrcode.addData(url);
//         // qrcode.make();
//
//         // ctx.fillColor = cc.Color.BLACK;
//
//         // //块宽高
//         // let tileW = width / qrcode.getModuleCount();
//         // let tileH = width / qrcode.getModuleCount();
//
//         // // draw in the Graphics
//         // for (let row = 0; row < qrcode.getModuleCount(); row++) {
//         //     for (let col = 0; col < qrcode.getModuleCount(); col++) {
//         //         if (qrcode.isDark(row, col)) {
//         //             // ctx.fillColor = cc.Color.BLACK;
//         //             let w = (Math.ceil((col + 1) * tileW) - Math.floor(col * tileW));
//         //             let h = (Math.ceil((row + 1) * tileW) - Math.floor(row * tileW));
//         //             ctx.rect(Math.round(col * tileW) - width / 2, Math.round(row * tileH) - width / 2, w, h);
//         //             ctx.fill();
//         //         }
//         //     }
//         // }
//     }
//
//     public static openLayerAction(node: cc.Node, callBack: any = null, sc: number = 1) {
//         node.scale = 0.2;
//         AudioPlay.getInstance().playWindowSound(2);
//         node.runAction(cc.sequence(cc.scaleTo(0.1, sc), cc.delayTime(0.1), cc.callFunc(callBack)));
//     }
//     public static openLayerAction2(node: cc.Node, callBack: any = null, sc: number = 1) {
//         node.scale = 0.2;
//         var amongScale = 1.1;
//         AudioPlay.getInstance().playWindowSound(2);
//         node.runAction(cc.sequence(cc.scaleTo(0.2, amongScale), cc.scaleTo(0.2, sc), cc.delayTime(0.1), cc.callFunc(callBack)));
//     }
//
//     public static showScrollScore(actionNode, lab_score: cc.Label, curScore, addScore, lCellScore, scrollAllTime = 1, oneTimeMax = 0.1, isUseIcon = true) {
//         var times = Math.floor(addScore / lCellScore);
//         if(lCellScore == 0){
//             cc.log("[showScrollScore]")
//             return
//         }
//         var avrage = lCellScore;
//         var tmpScore = 0;
//         var everyTime = scrollAllTime / times;
//         everyTime = everyTime > oneTimeMax ? oneTimeMax : everyTime;
//         var delTime = 0;
//         for (var i = 0; i < times; i++) {
//             (function (i) {
//                 delTime = everyTime * i;
//                 var seq = cc.sequence(cc.delayTime(delTime), cc.callFunc(function () {
//                     var strDec = "";
//                     var arr = avrage.toString().split(".");
//                     var length = arr.length > 1 ? arr[1].length : 0;
//                     length = length > 2 ? 2 : length;
//                     tmpScore = (i + 1) * avrage;
//                     strDec = (curScore + tmpScore).toFixed(length);
//
//                     //字体编码号错误暂时-代表+
//                     if (isUseIcon)
//                     {
//                         lab_score.string = GlobalUserItem.getCurrentTagStr() + strDec;
//                         if (i == times - 1) {
//                             var txtGold = GameTool.getGoldText(curScore + addScore);
//                             lab_score.string = GlobalUserItem.getCurrentTagStr() + txtGold;
//                         }
//                     }else
//                     {
//                         lab_score.string = strDec;
//                         if (i == times - 1) {
//                             lab_score.string = GameTool.getGoldText(curScore + addScore);
//                         }
//                     }
//
//                 }, this, null));
//                 actionNode.runAction(seq);
//             }.bind(this))(i);
//         }
//     }
//
//     /*********************************获取资源************************************ */
//     /*****************************必须是已经预加载的资源*************************** */
//     //获取单独图片
//     public static getSingleSpriteFrame(SpriteFrame: string, bundle = null): cc.SpriteFrame {
//         if (bundle) {
//             return bundle.get("images/" + SpriteFrame, cc.SpriteFrame);
//         } else {
//             return cc.resources.get(SpriteFrame, cc.SpriteFrame);
//         }
//     }
//
//     // 获取动画
//     public static getSkeletonData(name:string, bundle = null):sp.SkeletonData{
//         if(bundle){
//             return bundle.get("images/" + name, sp.SkeletonData)
//         }else{
//             return cc.resources.get(name, sp.SkeletonData);
//         }
//     }
//
//     // 获取骨骼动画和图集资源
//     public static getDragonAssert(name:string, bundle = null):dragonBones.DragonBonesAsset{
//         if(bundle){
//             return bundle.get("images/" + name, dragonBones.DragonBonesAsset)
//         }else{
//             return cc.resources.get(name, dragonBones.DragonBonesAsset);
//         }
//     }
//
//     public static getDragonAtlasAssert(name:string, bundle = null):dragonBones.DragonBonesAtlasAsset{
//         if(bundle){
//             return bundle.get("images/" + name, dragonBones.DragonBonesAtlasAsset)
//         }else{
//             return cc.resources.get(name, dragonBones.DragonBonesAtlasAsset);
//         }
//     }
//
//     //获取图集中的图片
//     public static getAtlasSpriteFrame(spriteAtlas: string, SpriteFrame: string, bundle = null): cc.SpriteFrame {
//         var atlas: cc.SpriteAtlas
//         if (bundle) {
//             atlas = bundle.get(spriteAtlas, cc.SpriteAtlas);
//
//         } else {
//             atlas = cc.resources.get(spriteAtlas, cc.SpriteAtlas);
//         }
//         return atlas.getSpriteFrame(SpriteFrame);
//     }
//
//     //获取一个预制体
//     public static getPrefab(prefabName: string): cc.Prefab {
//         var prefabResource: cc.Prefab = cc.resources.get(prefabName, cc.Prefab);
//         if (!prefabResource) {
//             cc.log("加载预制体资源失败", prefabName);
//             return null;
//         }
//         if (!(prefabResource instanceof cc.Prefab)) {
//             cc.log('你载入的不是预制资源!');
//             return null;
//         }
//         return prefabResource;
//     }
//
//     //获取一个预制体节点
//     public static getPrefabNode(prefabName: string): cc.Node {
//         var prefabResource: cc.Prefab = cc.resources.get(prefabName, cc.Prefab);
//         if (!prefabResource) {
//             cc.log("加载预制体资源失败", prefabName);
//             return;
//         }
//         if (!(prefabResource instanceof cc.Prefab)) {
//             cc.log('你载入的不是预制资源!');
//             return;
//         }
//         return cc.instantiate(prefabResource);
//     }
//
//     public static changeNumToWY(mNum): string {
//         let mStr: string = "";
//         if (mNum >= 100000000) {
//             mStr = mNum / 100000000 + "y";
//         }
//         else if (mNum >= 10000) {
//             mStr = mNum / 10000 + "w";
//         }
//         else {
//             mStr = mNum + "";
//         }
//         return mStr;
//     }
//     public static getRealNumber(number) {
//         // if (number>0) {
//         //     return number/10000
//         // } else{
//         return number
//         // }
//     }
//     public static toFormatStrWY(value: number) {
//         let resNum: number = 0;
//         let resStr: string = "";
//         if (value >= 100000000) {
//             resNum = value / 100000000;
//             resStr = Math.floor(resNum) + "y";
//         }
//         else if (value >= 10000) {
//             resNum = value / 10000;
//             resStr = Math.floor(resNum) + "w";
//         }
//         else {
//             resStr = "" + value;
//         }
//         return resStr;
//     }
//
//     public static toFormatStrWYD(value: number) {
//         let resNum: number = 0;
//         let resNumStr: string = "";
//         let resStr: string = "";
//         let mInd: number = 0;
//
//         if (value >= 100000000) {
//             resNum = value / 100000000;
//             resNumStr = "" + resNum;
//             mInd = resNumStr.indexOf(".");
//             if (mInd == -1) {
//                 resStr = resNum.toFixed(2) + "y";
//             }
//             else {
//                 resStr = resNumStr.substring(0, mInd + 3) + "y";
//             }
//         }
//         else if (value >= 10000) {
//             resNum = value / 10000;
//             resNumStr = "" + resNum;
//             mInd = resNumStr.indexOf(".");
//             if (mInd == -1) {
//                 resStr = resNum.toFixed(2) + "w";
//             }
//             else {
//                 resStr = resNumStr.substring(0, mInd + 3) + "w";
//             }
//         }
//         else {
//             resStr = "" + value;
//         }
//         return resStr;
//     }
//
//     public static getScaleRate = function (designSize) {
//         //宽高比大于设计，针对全面屏，部分控件放大的比例
//         //var designS = cc.view.getDesignResolutionSize();
//         //var visibleS = cc.view.getVisibleSize();
//         var frameSize = cc.winSize;
//         // var frameSize = cc.view.getFrameSize();
//         var frameProportion = frameSize.width / frameSize.height;
//         var designProportion = designSize.width / designSize.height;
//         frameProportion = parseFloat(frameProportion.toFixed(2));
//         designProportion = parseFloat(designProportion.toFixed(2));
//         cc.log("frameProportion:" + frameProportion + " designProportion:" + designProportion);
//         if (frameProportion > designProportion) {
//             var scaleRate = frameProportion / designProportion;
//             return scaleRate;
//         } else {
//             return 1;
//         }
//     }
//
//     public static designFit() {
//         var canvasScript = cc.Canvas.instance;
//         //var canvasScript = cc.find("Canvas").getComponent(cc.Canvas);
//         var designSize = canvasScript.designResolution;
//         var scale = ExternalFun.getScaleRate(designSize);
//         if (scale > 1) {
//             canvasScript.fitHeight = true;
//             canvasScript.fitWidth = false;
//         } else {
//             canvasScript.fitHeight = false;
//             canvasScript.fitWidth = true;
//         }
//     }
//
//     // 0:无需更新 1:有更新
//     public static compareVersion(version, minVersion) {
//         let ver1 = version.split('.');
//         let ver2 = minVersion.split('.');
//         if (ver1.length != ver2.length) {
//             return 1;
//         }
//         for (let i = 0; i < ver1.length; i++) {
//             let ve1 = parseInt(ver1[i]);
//             let ve2 = parseInt(ver2[i]);
//             if (ve2 > ve1) {
//                 return 1;
//             }
//         }
//         return 0;
//     }
//
//     public static getUpdateType(oldVersion, newVersion) {
//         if (oldVersion == newVersion) {
//             return 2;
//         }
//         var updateType;//0普通更新，1热更新
//         var arrOld = oldVersion.split(".");
//         var arrNew = newVersion.split(".");
//         for (var i = 0; i < arrOld.length; i++) {
//             var oldV = arrOld[i];
//             var newV = arrNew[i];
//             oldV = parseInt(oldV);
//             newV = parseInt(newV);
//             if (oldV < newV) {
//                 if (i == 0 || i == 1) {
//                     updateType = 0;
//                     cc.log("typpp0")
//                 }
//                 else if (i == 2 || i == 3) {
//                     updateType = 1;
//                     cc.log("typpp1");
//                 }
//                 break;
//             }
//             else if (oldV == newV) {
//                 updateType = 2;
//             }
//             else {
//                 //不需要更新
//                 updateType = 3;
//                 break;
//             }
//         }
//         return updateType;
//     }
//
//     public static sortHeigh(data) {
//         let keys = Object.keys(data);
//         var arr = [];
//         for (var i in keys) {
//             arr.push(keys[i]);
//         }
//         var tmp = Object.create(null);
//         arr.sort(function (a, b): number {
//             if (a > b) {
//                 return 1;
//             } else {
//                 return -1;
//             }
//
//         })
//         for (let i = 0; i < arr.length; i++) {
//             tmp[arr[i]] = data[arr[i]];
//         }
//         return tmp;
//     }
//
//     public static getBigfunSin(data) {
//         var str = "";
//         var key = GlobalUserItem.bigFunKey;
//         var data = this.sortHeigh(data);
//         if (data) {
//             for (let k in data) {
//                 if (str != "?") {
//                     str += "&";
//                 }
//                 str += k + "=" + data[k];
//             }
//             //_url += encodeURI(str);
//         }
//         str += "&key=" + key;
//         str = str.substringing(1, str.length);
//         var md5clone = new md5();
//         var sign = md5clone.md5toLowerCase(str);
//         return sign;
//     }
//
//     public static CalculationTimeInterval(time) {
//         let returnTime;
//         if (time < 1) {
//             returnTime = "0-1"
//         } else if (time >= 1 && time < 2) {
//             returnTime = "1-2"
//         } else if (time >= 2 && time < 3) {
//             returnTime = "2-3"
//         } else if (time >= 3 && time < 5) {
//             returnTime = "3-5"
//         } else if (time >= 5 && time < 10) {
//             returnTime = "5-10"
//         } else if (time >= 10 && time < 15) {
//             returnTime = "10-15"
//         } else if (time >= 15 && time < 20) {
//             returnTime = "15-20"
//         } else if (time >= 20) {
//             returnTime = "20+"
//         }
//         return returnTime;
//     }
//     //cardout_time
//     public static CalculationTimeIntervalC(oldTime) {
//         if (oldTime) {
//             let time = (new Date().getTime() - oldTime.getTime()) / 1000
//             let returnTime;
//             if (time < 5) {
//                 returnTime = "0-5"
//             } else if (time >= 5 && time < 10) {
//                 returnTime = "6-10"
//             } else if (time >= 10 && time < 15) {
//                 returnTime = "11-15"
//             } else if (time >= 15) {
//                 returnTime = "15+"
//             }
//             cc.log("CalculationTimeIntervalC", returnTime)
//             return returnTime;
//         } else {
//             return "-1"
//         }
//     }
//
//     //cardout_time
//     public static CalculationStayTime(oldTime) {
//         if (oldTime) {
//             let time = (new Date().getTime() - oldTime.getTime()) / 1000
//             let returnTime;
//             if (time <= 30) {
//                 returnTime = "0-30"
//             } else if (time > 30 && time <= 60) {
//                 returnTime = "31-60"
//             } else if (time > 60 && time <= 90) {
//                 returnTime = "61-90"
//             } else if (time > 90 && time <= 120) {
//                 returnTime = "91-120"
//             } else if (time > 120 && time <= 300) {
//                 returnTime = "121-300"
//             } else if (time > 300) {
//                 returnTime = "300+"
//             }
//             cc.log("CalculationPlayTime", returnTime)
//             return returnTime;
//         } else {
//             return "-1"
//         }
//     }
//     //cardout_time
//     public static CalculationGameNumber(gnumber) {
//         if (gnumber) {
//             let returnNumber;
//             if (gnumber <= 5) {
//                 returnNumber = gnumber + ""
//             } else if (gnumber > 5 && gnumber <= 10) {
//                 returnNumber = "6-10"
//             } else if (gnumber > 10 && gnumber <= 20) {
//                 returnNumber = "11-20"
//             } else if (gnumber > 20 && gnumber <= 50) {
//                 returnNumber = "21-50"
//             } else if (gnumber > 50 && gnumber <= 100) {
//                 returnNumber = "51-100"
//             } else if (gnumber > 100 && gnumber <= 300) {
//                 returnNumber = "101-300"
//             } else if (gnumber > 300) {
//                 returnNumber = "300+"
//             }
//             cc.log("CalculationGameNumber", returnNumber)
//
//             return returnNumber;
//         } else {
//             return "-1"
//         }
//     }
//     //play_time
//     public static CalculationPlayTime(oldTime) {
//         if (oldTime) {
//             let time = (new Date().getTime() - oldTime.getTime()) / 1000
//             let returnTime;
//             if (time <= 30) {
//                 returnTime = "0-30"
//             } else if (time > 30 && time <= 60) {
//                 returnTime = "31-60"
//             } else if (time > 60 && time <= 90) {
//                 returnTime = "61-90"
//             } else if (time > 90) {
//                 returnTime = "90+"
//             }
//             cc.log("CalculationPlayTime", returnTime)
//             return returnTime;
//         } else {
//             return "-1"
//         }
//     }
//
//     public static getGname(mskid) {
//         let gameString = "";
//         // if (typeof (mskid) === "number") {
//         //     mskid = mskid.toString()
//         // }
//         switch (mskid) {
//             case 101:
//                 gameString = "teenpatti";
//                 break;
//             case 353:
//                 gameString = "Rummy";
//                 break;
//             case 354:
//                 gameString = "AndarBahar";
//                 break;
//             case 119:
//                 gameString = "FruitSlot";
//                 break;
//             case "10007":
//                 gameString = "FruitSlo";
//                 break;
//         }
//         return gameString;
//     }
//
//     public static GetGameName(gameName) {
//         let gameString;
//         if (typeof (gameName) === "number") {
//             gameName = gameName.toString()
//         }
//         switch (gameName) {
//             case "0":
//                 gameString = "Plaza";
//                 break;
//             case "10200004":
//                 gameString = "TeenPatti";
//                 break;
//             case "10200005":
//                 gameString = "TeenPatti_Blind";
//                 break;
//             case "10200006":
//                 gameString = "TPJoker";
//                 break;
//             case "10200007":
//                 gameString = "TPAK47";
//                 break;
//             case "10200008":
//                 gameString = "TPShortcard";
//                 break;
//             case "10100005":
//                 gameString = "CallBreak";
//                 break;
//             case "10100006":
//                 gameString = "Rummy";
//                 break;
//             case "354":
//                 gameString = "AndarBahar";
//                 break;
//             case "AndarBahar":
//                 gameString = "AndarBahar";
//                 break;
//             case "TPWar":
//                 gameString = "TPWar";
//                 break;
//             case "20100002":
//                 gameString = "TPWar";
//                 break;
//             case "119":
//                 gameString = "SlotScene";
//                 break;
//             case "TeenPatti":
//                 gameString = "teenpatti";
//                 break;
//             default:
//                 gameString = "unknow";
//                 break;
//         }
//         return gameString;
//
//     }
//
//     public static GetGameBigName(gameName) {
//         let gameString;
//         if (typeof (gameName) === "number") {
//             gameName = gameName.toString()
//         }
//         switch (gameName) {
//             case "10001":
//                 gameString = "TP";
//                 break;
//             case "10002":
//                 gameString = "Rummy";
//                 break;
//             case "10003":
//                 gameString = "AB";
//                 break;
//             case "10004":
//                 gameString = "CB";
//                 break;
//             case "10005":
//                 gameString = "TPWar";
//                 break;
//             case "10006":
//                 gameString = "TCowboy";
//                 break;
//
//             default:
//                 gameString = "unknow";
//                 break;
//         }
//         return gameString;
//
//     }
//
//     // add action
//     public static playOpenLayerAnimation(node:cc.Node, callback = null){
//         if(!node){
//             cc.log("[playOpenLayerAnimation] not found the node")
//             return
//         }
//         node.setScale(cc.v3(.7))
//         cc.tween(node)
//         .to(.1,{easing:cc.easing.elasticInOut,scale:1})
//         // .to(.5,{scale:1})
//         .call(()=>{
//             if(callback){
//                 callback()
//             }
//         })
//         .start()
//     }
// }
