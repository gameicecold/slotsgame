import { _decorator, Component, Button, Node, ScrollView, Prefab, instantiate, log, Label, Sprite } from 'cc';
const {ccclass, property} = _decorator;

import { AudioPlay } from "../../../../Script/External/AudioPlay";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { HallHttpDataMgr } from "../External/HallDataMgr";
import { MailCaItem } from "./MailCaItem";
import { PublicDefine } from "../../../../Script/Model/PublicDefine";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { HttpMgr } from "../../../../Script/Net/HttpMgr";
import { GlobalLanText } from "../../../../Script/Lan/GlobalLanText";
// // E-mail 邮件界面（MailcalLayer.prefab）

@ccclass('MailCaLayer')

export class MailCaLayer extends Component {
    
    @property(Node)
    imgBg: Node = null;
    @property(Node)
    imgTitle: Node = null;

    @property(Button)
    bclse: Button = null;
    @property(Button)
    deleteBtn: Button = null;

    @property(Node)
    mailDetailNode: Node = null;
    @property(Node)
    mailListNode: Node = null;

    @property(ScrollView)
    mailScrollView: ScrollView = null;
    @property(Node)
    mailEmptyIcon: Node = null;

    @property(Node)
    mail_okbtn:Node = null;

    @property(Prefab)
    mailItem: Prefab = null;


    // 邮件信息
    private _mailInfo:any = null;

    onLoad() {
        if(GlobalLanText.getLoadRemoteSwitch()){
            this.initRemote()
        }
        log("MailCaLayer");
        this.mailEmptyIcon.getComponent(Label).string = GlobalLanText.getStr("mailCalayer_uiStr")
        this.addEvents();  
    }
	initRemote(){
       // ExternalFun.delayDisplayWindow(this.node,"MailCaLayer")
        let url_commonnew = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/commonnew/" 
        let url_email = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/email_pic/" 
        //
        let url_1 =  url_commonnew+"common_bg_2.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1,this.imgBg.getComponent(Sprite))
        let url_2 =  url_email+"MailBox.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2,this.imgTitle.getComponent(Sprite))
        let url_3 =  url_email+"delect.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_3,this.deleteBtn.node.getComponent(Sprite))
    }
    // start () {}

    private addEvents(): void {
        this.bclse.node.on(Node.EventType.TOUCH_END, this.onClose, this);
        this.deleteBtn.node.on(Node.EventType.TOUCH_END, this.onClickDel, this);
        this.mail_okbtn.on(Node.EventType.TOUCH_END, this.onMailOkBtn, this)

        ExternalFun.getEventCenter().on("ShowMailDetail", this.showMailDetailInfo, this);
    }

    protected onDisable(): void {
        //ExternalFun.getEventCenter().targetOff(this);
    }
    protected onDestroy(): void {
        ExternalFun.getEventCenter().targetOff(this);
    }

    // 初始化
    public initMailView(): void {
        // 获取邮件数据
        if (HallHttpDataMgr.getInstance().systemNoticeData)
        {
            this._mailInfo = HallHttpDataMgr.getInstance().systemNoticeData.emaillist;
        }
        
        // 设置界面
        this.mailListNode.active = true;
        this.mailDetailNode.active = false;
        // 设置邮件列表信息
        this.setMailList();
    }

    onMailOkBtn(){
        this.mailDetailNode.active = false;
        this.mailListNode.active = true;
    }

    // 设置邮件列表信息
    setMailList()
    {
        
        if (this._mailInfo == null || this._mailInfo.length == 0)
        {
            // 没有邮件
            this.mailScrollView.content.removeAllChildren();
            this.mailEmptyIcon.active = true;
            this.deleteBtn.node.active = false;
        }else
        {
            // 有邮件
            this.mailEmptyIcon.active = false;
            this.deleteBtn.node.active = true;
            // 删除多余的item
            if (this.mailScrollView.content.children.length > this._mailInfo.length)
            {
                for (let i=this.mailScrollView.content.children.length-1 ; i>=this._mailInfo.length; i--)
                {
                    this.mailScrollView.content.children[i].removeFromParent();
                }
            }
            // 设置邮件列表
            for (let i=0; i<this._mailInfo.length; i++)
            {
                let pItem = this.mailScrollView.content.children[i];
                if (pItem == null)
                {
                    pItem = instantiate(this.mailItem);
                    this.mailScrollView.content.addChild(pItem);
                }
                pItem.getComponent(MailCaItem).setMailItem(this._mailInfo[i]);
            }
        }
    }

    // 显示邮件内容
    showMailDetailInfo(pMailId:any)
    {
        this.mailListNode.active = false;
        this.mailDetailNode.active = true;

        // 获取邮件信息
        let pMailData = this.getMailDataById(pMailId);
        log("[showMailDetailInfo] pMailId", pMailId)
        log("[showMailDetailInfo] pMailData", pMailData)

        if (pMailData)
        {
            this.mailDetailNode.getChildByName("title").getComponent(Label).string = pMailData ? pMailData.title : "";
            this.mailDetailNode.getChildByName("content").getComponent(Label).string = pMailData ? ("   " + pMailData.content ) : "";
            this.mailDetailNode.getChildByName("time").getComponent(Label).string = pMailData ? pMailData.createtime: "";
        }
    }

    // 根据id获取邮件内容
    getMailDataById(nId:number):any
    {
        let pData = null
        for (let i=0; i<this._mailInfo.length; i++)
        {
            if (nId == this._mailInfo[i].idx)
            {
                pData = this._mailInfo[i];
                break
            }
        }

        return pData;
    }

    // 关闭按钮
    onClose()
    {
        AudioPlay.getInstance().playWindowSound(0);
        if (this.mailDetailNode.active == true)
        {
            // 关闭邮件内容
            this.mailDetailNode.active = false;
            this.mailListNode.active = true;
        }else
        {
            // 关闭邮件界面
            this.node.active = false;
        }
    }

    // 删除按钮
    onClickDel() {
        AudioPlay.getInstance().playWindowSound(2);
        let ostime = Math.floor(new Date().getTime()/1000);
        let url = PublicDefine.MAIN_URL_HEAD + "/lucyallmain/deleteEmail";
        let params = "userid=" + GlobalUserItem.dwUserID + "&time=" + ostime + "&signature=" + GlobalUserItem.getSignature(ostime);
        HttpMgr.getInstance().sendRequest_fastGet(url, params);
        // 删除数据
        let isdel = false
        for (let i=this._mailInfo.length-1; i>=0; i-- )
        {
            if (this._mailInfo[i].status == 1)
            {
                this._mailInfo.splice(i, 1);
                isdel = true;
            } 
        }
        if (isdel)
        {
            ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("mailCalayer_str1"));
            // 刷新列表
            if (this.setMailList)
                this.setMailList();
        }else
        {
            ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("mailCalayer_str2"));
        }
    }
}
