/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { Button, Component, Label, Sprite, _decorator, sys } from "cc";
import { AudioPlay } from "../External/AudioPlay";
import { MultiPlatform } from "../External/MultiPlatform";
import { GlobalUserItem } from "../Model/GlobalUserItem";
import { GlobalLanText } from "../Lan/GlobalLanText";
import { ExternalFun } from "../External/ExternalFun";
const {ccclass, property} = _decorator;

// 客服界面（service.prefab）
@ccclass
export default class Service extends Component {

    @property(Sprite)
    imgBg: Sprite = null;
    @property(Sprite)
    imgTitle: Sprite = null;

    @property(Button)
    closeBtn: Button = null;
    @property(Button)
    openBtn: Button = null;

    @property(Button)
    openBtn1: Button = null;

    @property(Label)
    lbTips: Label = null;

    // @property(Button)
    // copyBtn: Button = null;
    // @property(Label)
    // emailWord: Label = null;

    private _serverConfig:any = null;
    private _contact:any = null;
    onLoad(){
        if(GlobalLanText.getLoadRemoteSwitch()){
            this.initRemote()
        }
    }
    start () {
        this._serverConfig = GlobalUserItem.hallMainInfo.contact;

        this.lbTips.string = GlobalLanText.getStr("service_uiStr1")
        // 设置客服email
        this._contact = this._serverConfig.contact;
        // this.emailWord.string = this._contact.email;

        // 按钮监听
        this.closeBtn.node.on("click", this.closeFunc, this);
        this.openBtn.node.on("click", this.openFunc, this);
        this.openBtn1.node.on("click", this.openFunc, this);
        // this.copyBtn.node.on("click", this.copyFunc, this);
    }
    
    initRemote(){   
        let url_service_pic = GlobalLanText.lanDownLoadUrl + "tfonzt/service_pic/"
        let url_1 = url_service_pic+"common_bg_2.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1,this.imgBg.node.getComponent(Sprite))
        //
        let url_2 =  url_service_pic+"CustomService.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2,this.imgTitle.node.getComponent(Sprite)) 
        //       
        let url_3 =  url_service_pic+"service_open.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_3,this.openBtn1.node.getChildByName("sp").getComponent(Sprite)) 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_3,this.openBtn.node.getChildByName("sp").getComponent(Sprite)) 
    }   

    // 关闭按钮
    closeFunc()
    {
        this.node.removeFromParent();
    }

    // 打开按钮
    openFunc()
    {
        sys.openURL(this._serverConfig.email);
        // MultiPlatform.getInstance().callPayUrl(this._serverConfig.email)
        
    }

    // 复制按钮
    copyFunc()
    {
        MultiPlatform.getInstance().copyToClipboard(this._contact.email);
    }
}
