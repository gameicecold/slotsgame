

/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { ExternalFun } from "../../External/ExternalFun";
import { GameFrameEngine } from "../../Model/GameFrameEngine";
import { GlobalUserItem } from "../../Model/GlobalUserItem";
import WindowManager from "../../Model/WindowManager";
import { INTERACT_TYPE } from "./CommonConst";
import { GlobalLanText } from "../../../Script/Lan/GlobalLanText";
import { Component, ScrollView, Sprite, _decorator, assetManager, instantiate, log,Node } from "cc";
const { ccclass, property } = _decorator;

@ccclass('ChatWindow')
export class ChatWindow extends Component {

    @property(Node)
    contentEmot: Node = null;
    // @property(Node)
    // contentWord: Node = null;
    @property(ScrollView)
    scrollEmot: ScrollView = null;
    // @property(ScrollView)
    // scrollWord: ScrollView = null;
    // @property(ToggleContainer)
    // toggleGroup: ToggleContainer = null;
    // @property(Toggle)
    // toggleEmot: Toggle = null;
    // @property(Toggle)
    // toggleWord: Toggle = null;
    @property(Node)
    emojiItem: Node = null;

    @property(Node)
    gift_title:Node = null;

    @property(Node)
    emoj_title:Node = null;
    // @property(Node)
    // quickItem: Node = null;

    public static wordList: string[] = [
        "Play Fast",
        "Jaldi khelo",
        "Please play bind",
        "Blind khelo",
        "Hi all",
        "This is great game",
        "Thank you",
        "It's your day today",
        "Good luck",
        "I won",
        "Wow!!!"
    ];
    // private wordList: string[] = [
    //     "快点吧,我等的花儿都谢了",
    //     "大家好,很高兴见到各位",
    //     "又断线了,网络怎么这么差啊",
    //     "与你合作真是太愉快了",
    //     "交个朋友吧,能告诉我你的联系方式吗?",
    //     "你是MM还是GG?",
    //     "不要吵了,专心玩游戏吧",
    //     "不要走,决战到天亮",
    //     "各位,真是不好意思,我要走了",
    //     "再见了,我会想念大家的"];

    public static emotList: string[] = [
        "bizui", "ziya", "daai", "deyi",
        "fadai", "fanu", "ganga", "haixiu",
        "jingkong", "kun", "kuqi", "piezui",
        "touxiao", "yiwen", "zaijian", "zhuakuang",
    ];
    
    onLoad() {

        //表情
        
        // // todo gift
        // //文字
        // var num = 11;
        // for (var i = 0, len = num; i < len; i++) {
        //     log("dsfdsaf"+i);
        //     var pre = instantiate(this.quickItem)
        //     pre.active = true;
        //     // var quick = pre.getChildByName("icon").getComponent(Sprite);
        //     // quick.spriteFrame = ExternalFun.ResourceSp.getQuickWordFrame(i+1);
        //     var lab_content = pre.getChildByName("lab_content").getComponent(Label);
        //     lab_content.string = ChatWindow.wordList[i];
        //     this.contentWord.addChild(pre);
        //     pre.name = "" + (i+1);
        //     pre.on(Node.EventType.TOUCH_END, this.onSendWord, this);
        // }

        // this.toggleEmot.node.on("toggle", this.onToggle, this);
        // this.toggleWord.node.on("toggle", this.onToggle, this);
        // this.scrollEmot.node.active = false;
    }

    showEmojPanel(){
        var num = 12;
        let bdle = assetManager.getBundle('Hall')
        for (var i = 0, len = num; i < len; i++) {
            var pre = instantiate(this.emojiItem)
            pre.active = true;
            var emotItem = pre.getChildByName("icon").getComponent(Sprite);
            let emjStr = `gdHall/Emoji/bq_${i+1}`
            emotItem.spriteFrame = ExternalFun.getSingleSpriteFrame(emjStr, bdle)
            this.contentEmot.addChild(pre);
            emotItem.node.name = ""+ (201 + i);
            emotItem.node.on(Node.EventType.TOUCH_END, this.onSendEmot, this);
        }

        this.gift_title.active = false
        this.emoj_title.active = true
    }

    showGiftPanel(uItem){
        
        // uItem palyer info
        // gift
        var num = 15;
        let bdle = assetManager.getBundle('Hall')
        for (var i = 0, len = num; i < len; i++) {
            var pre = instantiate(this.emojiItem)
            pre.active = true;
            var emotItem = pre.getChildByName("icon").getComponent(Sprite);
            let emjStr = `gdHall/game_gift/gift_${i+1}`
            emotItem.spriteFrame = ExternalFun.getSingleSpriteFrame(emjStr, bdle)
            this.contentEmot.addChild(pre);
            emotItem.node.name = ""+ (i + 1);
            emotItem.node["uItem"] = uItem
            emotItem.node.on(Node.EventType.TOUCH_END, this.onSendGift, this);
        }

        this.gift_title.active = true
        this.emoj_title.active = false
    }

    private onSendEmot(e): void {
        
        var sender = GlobalUserItem.dwUserID;
        var num = Number(e.target.name);
        // var type = INTERACT_TYPE.INTERACT_EMOJI;
        var index = num;
        log("[onSendEmot] index", index)
        GameFrameEngine.getInstance().sendUserExpression(index, sender);
        WindowManager.instance.closeWindow(this.node);
    }

    private onSendGift(event){
        if(GlobalUserItem.expressAniLimit){
            ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("chatWindow_str1"))
            return
        }
        let num = Number(event.target.name);
        let uItem = event.target["uItem"]
        GameFrameEngine.getInstance().sendGiftExpression(num, uItem.dwUserID)
        GlobalUserItem.expressAniLimit = true
        WindowManager.instance.closeWindow(this.node);
    }

    private onSendWord(e): void {
        //var word: string = this.wordList[Number(e.target.name)];
        //GameFrameEngine.getInstance().sendUserChat(128, 0xffffff, 0, word);
        log("onsendword");
        var sender = GlobalUserItem.dwUserID;
        var num = Number(e.target.name);
        var type = INTERACT_TYPE.INTERACT_QUICKWORD;
        var index = type*1000+num;
        GameFrameEngine.getInstance().sendUserExpression(index, sender);
        WindowManager.instance.closeWindow(this.node);
    }

    // private onToggle(e: Event.EventTouch): void {
    //     this.scrollEmot.node.active = this.toggleEmot.isChecked;
    //     this.scrollWord.node.active = !this.toggleEmot.isChecked;
    // }
    onClickClose(){
        WindowManager.instance.closeWindow(this.node);
    }
}
