/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { AudioPlay } from "../../../../Script/External/AudioPlay";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { HeadSprite } from "../../../../Script/External/HeadSprite";
import { MultiPlatform } from "../../../../Script/External/MultiPlatform";
import GameTool from "../../../../Script/Game/GameTool";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { PublicDefine } from "../../../../Script/Model/PublicDefine";
import SceneManager from "../../../../Script/Model/SceneManager";
import { HttpMgr } from "../../../../Script/Net/HttpMgr";
import { HallHttpDataMgr } from "../External/HallDataMgr";
import { GlobalLanText } from "../../../../Script/Lan/GlobalLanText";
import { Button, Component, EditBox, Label, Prefab, Sprite, _decorator, assetManager,Node, sys, log, director, game, instantiate, v3 } from "cc";
const { ccclass, property } = _decorator;


// 玩家信息界面（uzeroeCenter.prefab）
@ccclass
export class UFoUsmeInfo extends Component {

    @property(Node)
    imgBg: Node = null;
    @property(Node)
    imgTitle: Node = null;

    @property(Button)
    bopenhed: Button = null;
    @property(Button)
    bkclllose: Button = null;
    @property(Button)
    brkbcoy: Button = null;

    @property(Button)
    bdietname: Button = null;

    // @property(Button)
    // bnickclse: Button = null;

    // @property(Node)
    // nickflayer: Node = null;

    // @property(EditBox)
    // edbnamenick: EditBox = null;

    @property(Label)
    lenamnick: Label = null;
    @property(Label)
    lenaid: Label = null;
    @property(Label)
    lengold: Label = null;

    @property(Label)
    lbTitleName: Label = null;
    @property(Label)
    lbTitleGameID: Label = null;
    @property(Label)
    lbTitleCash: Label = null;
    @property(Label)
    lbTitlePhone: Label = null;

    @property(Sprite)
    bhead: Sprite = null;

    @property(Sprite)
    headFrame:Sprite = null;

    @property(Prefab)
    fixModifL: Prefab = null;

    @property(Node)
    addcash_btn:Node = null;

    @property(Node)
    bindPhone_btn:Node = null;

    @property(Node)
    exit_btn:Node = null;

    @property(Node)
    logout_btn:Node = null;

    @property(Node)
    phoneNum_lb:Node = null;

    @property(Node)
    phoneNum_bg:Node = null;

    @property(Node)
    left_switchArr: Node [] = []

    // edit nick name
    @property(Node)
    editNickNamePanel:Node = null;

    @property(EditBox)
    namebox:EditBox = null;

    @property(Node)
    name_ok_btn:Node = null;

    @property(Node)
    name_close_btn:Node = null;

    @property(Label)
    mainVersion:Label = null;

    @property(Label)
    hallVersion:Label = null;

    @property(Label)
    lbEditTitle:Label = null;

    onLoad() {
        if(GlobalLanText.getLoadRemoteSwitch()){
            this.initRemote()
        }
    }
    start() {
        // 头像
        var faceBg = this.bhead;
        HeadSprite.showHeadImg(faceBg.node, GlobalUserItem, true);
        // if(GlobalLanText.getLanguage() == "India" || GlobalLanText.getLanguage() == "Indonesia"){ 
        //     faceBg.node.setScale(v3(1.2,1.2,1.2))
        // }
        // 有第三方头像则不能修改头像
        if (GlobalUserItem.bThirdPartyLogin && GlobalUserItem.szFaceUrl.length > 10) {
            this.bopenhed.node.active = false;
        }

        let vipInfo = HallHttpDataMgr.getInstance().hallvipInfo
        let str = `head_frame_${vipInfo.currentVipLevel}`
        this.headFrame.spriteFrame = ExternalFun.getAtlasSpriteFrame(GlobalLanText.getLoadDir() + "/headframe/headvipframe1",str, assetManager.getBundle('Hall'));
        // this.headFrame.spriteFrame = ExternalFun.getSpriteCache("Hall_vipHeadFrame").getSpriteFrame(str)

        // nickname
        GameTool.setNameLimit(GlobalUserItem.szNickName, this.lenamnick, 12);
        // ID
        this.lenaid.string = GlobalUserItem.dwGameID + "";
        // 金币
        if(GlobalLanText.getLanguage() == "Indonesia"){
            this.lengold.string = ExternalFun.formatNumber(Number(GlobalUserItem.lUserScore));
        }else{
            this.lengold.string = ExternalFun.getStrForNumber(GlobalUserItem.lUserScore, 2);
        }
      

        // 注册监听
        this.addEvent();

        this.bindPhone_btn.active = !GlobalUserItem.isBdPhone;
        this.phoneNum_bg.active = GlobalUserItem.isBdPhone;

        this.reqPhoneNum();

        this.mainVersion.string = GlobalLanText.getStr("ufousmeInfo_string1") + GlobalUserItem.m_MainVersion;
        this.hallVersion.string = GlobalLanText.getStr("ufousmeInfo_string2") + GlobalUserItem.m_HallVersion;

        this.lbTitleName.string = GlobalLanText.getStr("ufousmeInfo_uiStr1")
        this.lbTitleGameID.string = GlobalLanText.getStr("ufousmeInfo_uiStr2")
        this.lbTitleCash.string = GlobalLanText.getStr("ufousmeInfo_uiStr3")
        this.lbTitlePhone.string = GlobalLanText.getStr("ufousmeInfo_uiStr4")

        this.lbEditTitle.string = GlobalLanText.getStr("ufousmeInfo_uiStr5")
        this.namebox.placeholder = GlobalLanText.getStr("ufousmeInfo_uiStr6")
    }
    
    initRemote(){  
        ExternalFun.delayDisplayWindow(this.node,"UFoUsmeInfo")
        let url_commonnew = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/commonnew/"
        let url_userinfo = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/userinfo/"
        let url_1 = url_userinfo+"Information.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1,this.imgTitle.getComponent(Sprite))
        //
        let url_2 =  url_commonnew+"common_bg_2.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2,this.imgBg.getComponent(Sprite)) 
        //
        let url_3 =  url_userinfo+"ExitGame.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_3,this.exit_btn.getComponent(Sprite)) 
        //
        let url_4 =  url_userinfo+"Logout.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_4,this.logout_btn.getComponent(Sprite)) 
        //
        let url_5 =  url_userinfo+"bindphone.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_5,this.bindPhone_btn.getComponent(Sprite)) 
        //
        let url_6 =  url_userinfo+"bindphone.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_6,this.bindPhone_btn.getComponent(Sprite)) 
        //
        let url_7 =  url_userinfo+"bindphone.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_7,this.bindPhone_btn.getComponent(Sprite)) 

        let url_8 =  url_userinfo+"btn_setting_on.png" 
        let url_9 =  url_userinfo+"btn_setting_off.png" 
        for (let index = 0; index < this.left_switchArr.length; index++) {
            ExternalFun.getInstance().loadRemoteSpriteFrame1(url_8,this.left_switchArr[index].getChildByName("on").getComponent(Sprite))
            ExternalFun.getInstance().loadRemoteSpriteFrame1(url_9,this.left_switchArr[index].getChildByName("off").getComponent(Sprite))  
        }
        let url_10 =  url_userinfo+"music.png" 
        let url_11 =  url_userinfo+"sound.png" 
        let url_12 =  url_userinfo+"Vibretion.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_10,this.left_switchArr[0].parent.getComponent(Sprite))
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_11,this.left_switchArr[1].parent.getComponent(Sprite))
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_12,this.left_switchArr[2].parent.getComponent(Sprite))
    }   

    reqPhoneNum(){
        let httphdUrl = PublicDefine.MAIN_URL_HEAD + "/pay/bill";
        let nTime = Math.floor(new Date().getTime()/1000);
        let params = "userId=" + GlobalUserItem.dwUserID + "&time=" + nTime + "&signature=" + GlobalUserItem.getPaySignature(nTime);
        SceneManager.getInstance().showWaitLayer(10)
		HttpMgr.getInstance().sendRequest_fastGet(httphdUrl, params, (err, pInfo) => {
            SceneManager.getInstance().hideWaitLayer()
            if (!err && pInfo && pInfo.data) {
                if(pInfo.data.phone &&  pInfo.data.phone != ""){
                    this.phoneNum_lb.getComponent(Label).string = pInfo.data.phone + "";
                }
			}
        })
    }

    onDisable(): void {
        ExternalFun.getEventCenter().targetOff(this);
        
        let sound = 1;
        if (GlobalUserItem.bSoundAble == false){
            sound = 0;
        }
        let eff = 1;
        if (GlobalUserItem.bEffectAble == false){
            eff = 0;
        }
        let sk = 1;
        if (GlobalUserItem.bShake == false){
            eff = 0;
        }

        log("[tangligen] user info onDisable")
        sys.localStorage.setItem('bSoundAble', sound);
        sys.localStorage.setItem('bEffectAble',eff);
        sys.localStorage.setItem("bShake", sk);
    }


    // 注册监听
    addEvent() {
        this.bopenhed.node.on(Node.EventType.TOUCH_END, this.onOpenHeadEdit, this);
        this.bkclllose.node.on(Node.EventType.TOUCH_END, this.onClose, this);
        this.brkbcoy.node.on(Node.EventType.TOUCH_END, this.onCopy, this);
        this.bdietname.node.on(Node.EventType.TOUCH_END, this.onEditName, this);


        
        // this.bnickclse.node.on(Node.EventType.TOUCH_END, this.OnClickCloseFix, this);
        // this.edbnamenick.node.on("editing-did-ended", this.onEdiEDN, this);

        ExternalFun.getEventCenter().on("UPDATE_NICKNAME", this.onUpdataNick, this); // 更新昵称
        ExternalFun.getEventCenter().on("UPDATE_HEAD", this.onUpdataHead, this); // 更新头像
        

        // name panel
        this.name_close_btn.on(Node.EventType.TOUCH_END, this.onbtnCallback, this);
        this.name_ok_btn.on(Node.EventType.TOUCH_END, this.onbtnCallback, this);

        this.bindPhone_btn.on(Node.EventType.TOUCH_END, this.onbtnCallback, this);
        this.addcash_btn.on(Node.EventType.TOUCH_END, this.onbtnCallback, this);

        this.exit_btn.on(Node.EventType.TOUCH_END, this.onbtnCallback, this);
        this.logout_btn.on(Node.EventType.TOUCH_END, this.onbtnCallback, this);

        for (let index = 0; index < this.left_switchArr.length; index++) {
            this.left_switchArr[index].on(Node.EventType.TOUCH_END, this.onbtnCallback, this);

            if(index == 0){
                this.showOn(this.left_switchArr[index], GlobalUserItem.bSoundAble)
            }else if(index == 1){
                this.showOn(this.left_switchArr[index], GlobalUserItem.bEffectAble)
            }else if(index == 2){
                this.showOn(this.left_switchArr[index], GlobalUserItem.bShake)
            }

        }
    }

    onbtnCallback(event){
        let targ = event.target;
        if(this.name_close_btn == targ){
            this.editNickNamePanel.active = false;
            this.namebox.string = ""
        }else if (this.name_ok_btn == targ){
            let tName = this.namebox.string;
            tName = tName.replace(/\s+/g, '')
            if(tName == null || tName == ""){
                ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("ufousmeInfo_str1"));
                return
            }
            
            this.sendChangeNickName(tName);
            this.namebox.string = ""
            this.editNickNamePanel.active = false;
        }else if(this.addcash_btn == targ){
            this.node.removeFromParent()

            ExternalFun.getEventCenter().emit("addCashLayer")

        }else if(this.bindPhone_btn == targ){
            this.node.removeFromParent()
            
            ExternalFun.getEventCenter().emit("OPEN_BDPHONE_LAYER")
        }else if(this.exit_btn == targ){
            game.end();

        }else if(this.logout_btn == targ){
            GlobalUserItem.showPopLogonLb = []
            sys.localStorage.setItem("auto_logon"+MultiPlatform.getInstance().getAndroidID(), "0")
            sys.localStorage.setItem('LoginPhone'+MultiPlatform.getInstance().getAndroidID(), "");
            AudioPlay.getInstance().playWindowSound(1);
            director.loadScene("LogonLayer");
            GlobalUserItem.resttData();
        }else if(this.left_switchArr[0] == targ){
            // sound
            this.changeState(targ)
            AudioPlay.getInstance().setMusicEnable(targ.children[0].active);

        }else if(this.left_switchArr[1] == targ){
            this.changeState(targ)
           
            AudioPlay.getInstance().setEffectEnable(targ.children[0].active);
        }else if(this.left_switchArr[2] == targ){
            this.changeState(targ)
            GlobalUserItem.bShake = targ.children[0].active;
        }
    }
    changeState(nd:Node){
        if(!nd) return;
        let show1 = nd.children[0].active
        nd.children[0].active = !show1;
        nd.children[1].active = show1;
    }

    showOn(nd:Node, isOn:boolean = true){
        if(!nd) return;
        nd.children[0].active = isOn;
        nd.children[1].active = !isOn;
    }

    // 昵称的编辑框监听
    onEdiEDN(event) {
        //这里 editbox 是一个 EditBox 对象
        //这里的 customEventData 参数就等于你之前设置的 "foobar"
        // if (event == this.edbnamenick) {
        //     this.OnClickFixname();
        // }
    }

    // 编辑头像的按钮实现
    onOpenHeadEdit() {
        //打开头像切换
        var layer = instantiate(this.fixModifL);
        this.node.getParent().insertChild(layer, 10);
        layer.setPosition(v3(0, 0, 0))

        ExternalFun.playOpenLayerAnimation(layer)
    }

    // 关闭界面按钮的实现
    onClose() {
        AudioPlay.getInstance().playWindowSound(0);
        this.node.removeFromParent();
    }

    // 复制按钮的实现
    onCopy() {
        AudioPlay.getInstance().playWindowSound(1);
        //复制到剪切板
        MultiPlatform.getInstance().copyToClipboard(GlobalUserItem.dwGameID + "")
        ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("ufousmeInfo_str2"));
    }

    // 修改昵称按钮的实现
    onEditName() {
        AudioPlay.getInstance().playWindowSound(1);
        // this.lenamnick.node.active = false
        // this.nickflayer.active = true;
        // this.edbnamenick.string = GlobalUserItem.szNickName
        // todo show a tip
        
        this.editNickNamePanel.active = true;
        // ExternalFun.playOpenLayerAnimation(this.editNickNamePanel);

    }

    // 更新昵称
    onUpdataNick() {
        GameTool.setNameLimit(GlobalUserItem.szNickName, this.lenamnick, 12);
    }

    // 更新头像
    onUpdataHead() {
        HeadSprite.showHeadImg(this.bhead.node, GlobalUserItem, true);
    }

    // 昵称编辑结束
    OnClickFixname() {
        // GlobalUserItem.TDOnEvent("user_nickname_ok_click");

        // var name = this.edbnamenick.string;
        // log("name", name)
        // log("name", GlobalUserItem.szNickName)

        // if ("" == name || String(name) == String(GlobalUserItem.szNickName)) {
        //     this.edbnamenick.string = "";
        //     this.OnClickCloseFix();
        //     return;
        // }
        // // 发送修改昵称
        // HttpMgr.getInstance().sendChangeNickName(this.edbnamenick.string);
        // this.edbnamenick.string = "";
        // this.OnClickCloseFix();
    }

    // 昵称编辑结束
    OnClickCloseFix() {
        this.lenamnick.node.active = true
        this.lenamnick.horizontalAlign = Label.HorizontalAlign.LEFT
        // this.nickflayer.active = false;
    }

    // 发送修改昵称
    sendChangeNickName(nickName: string) {
        let self = this;
        let headUrl = PublicDefine.MAIN_URL_HEAD + "/set/updateName";
        let params = "nickName=" + nickName + "&userId=" + GlobalUserItem.dwUserID;
        SceneManager.getInstance().showWaitLayer(10);
        HttpMgr.getInstance().sendRequest_fastGet(headUrl, params, (err, pInfo) => {
            SceneManager.getInstance().hideWaitLayer();
            if (!err && pInfo) {
                if (pInfo.msg == "SUCCESS") {
                    ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("ufousmeInfo_str3"));
                    // 存储新名字
                    let newName = pInfo.data;
                    GlobalUserItem.szNickName = newName;
                    // 显示新名字
                    GameTool.setNameLimit(GlobalUserItem.szNickName, self.lenamnick, 12);
                    // 通知大厅更新昵称
                    ExternalFun.getEventCenter().emit("UPDATE_NICKNAME");
                } else {
                    ExternalFun.getToastLayer().showToast(2,GlobalLanText.getStr("ufousmeInfo_str4"))
                }
            }
        })
    }
}
