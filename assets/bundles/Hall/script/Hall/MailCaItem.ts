import { _decorator, Component, Node, Label, log } from 'cc';
const {ccclass, property} = _decorator;

import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { PublicDefine } from "../../../../Script/Model/PublicDefine";
import { HttpMgr } from "../../../../Script/Net/HttpMgr";
import { GlobalLanText } from "../../../../Script/Lan/GlobalLanText";

@ccclass('MailCaItem')
export class MailCaItem extends Component {
    @property(Node)
    openedItem:Node = null;      //已读节点
    @property(Node)
    unopenItem:Node = null;    // 未读节点

    private _mailData:any = null;

    protected onLoad(): void {
        // 注册监听
        this.openedItem.on(Node.EventType.TOUCH_END, this.readMailFunc, this)
        this.unopenItem.on(Node.EventType.TOUCH_END, this.readMailFunc, this)
    }

    // 设置邮件信息
    public setMailItem(pMailData:any)
    {
        this._mailData = pMailData;
        this.updateMailData();
    }

    // 更新邮件
    public updateMailData():void{
        if (this._mailData.status != 1)
        {
            // 未读
            this.openedItem.active = false;
            this.unopenItem.active = true;

            this.setItemInfo(this.unopenItem);
        }else
        {
            // 已读
            this.openedItem.active = true;
            this.unopenItem.active = false;

            this.setItemInfo(this.openedItem);
        }
    }

    // 设置Item内容
    private setItemInfo(pNode:Node)
    {
        pNode.getChildByName("sender").getComponent(Label).string = GlobalLanText.getStr("mailCaIten_string1") + this._mailData.sender;
        pNode.getChildByName("content").getComponent(Label).string = this._mailData.title;
        pNode.getChildByName("time").getComponent(Label).string = this._mailData.createtime;
    }

    // 阅读邮件
    readMailFunc()
    {
        log("[readMailFunc] this._mailData", this._mailData)
        // 通知服务器已阅读
        let ostime = Math.floor(new Date().getTime()/1000);
        let url = PublicDefine.MAIN_URL_HEAD + "/lucyallmain/checkEmail";
        let params = "userid=" + GlobalUserItem.dwUserID + "&emailId=" + this._mailData.idx + "&time=" + ostime + "&signature=" + GlobalUserItem.getSignature(ostime);
        HttpMgr.getInstance().sendRequest_fastGet(url, params);

        // 设置邮件为已读
        if (this._mailData.status == 0)
        {
            this._mailData.status = 1;
            // 更新item
            this.updateMailData();
            // 刷新大厅邮件红点 ?? 这能刷新？？
            ExternalFun.getEventCenter().emit("REFLASH_MAIL_TIP");
        }
        
        // 通知显示邮件内容
        ExternalFun.getEventCenter().emit("ShowMailDetail", this._mailData.idx);
    }
}
