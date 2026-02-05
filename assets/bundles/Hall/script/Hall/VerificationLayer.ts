import { _decorator, Component, Button, Label, EditBox } from 'cc';
const {ccclass, property} = _decorator;

import { AudioPlay } from "../../../../Script/External/AudioPlay";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { MultiPlatform } from "../../../../Script/External/MultiPlatform";
import { PublicDefine } from "../../../../Script/Model/PublicDefine";
import SceneManager from "../../../../Script/Model/SceneManager";
import { HttpMgr } from "../../../../Script/Net/HttpMgr";
import { GlobalLanText } from "../../../../Script/Lan/GlobalLanText";

@ccclass('VerificationLayer')
export default class VerificationLayer extends Component {
    @property(Button)
    closeBtn: Button | null = null;
    @property(Button)
    submitBtn: Button | null = null;
    @property(Button)
    sendBtn: Button | null = null;
    @property(Label)
    sendWord: Label | null = null;
    @property(Label)
    label_mobile: Label | null = null;
    @property(EditBox)
    eb_mobile: EditBox | null = null;
    @property(EditBox)
    eb_opt: EditBox | null = null;
    private _nType:number = 1;
    private _params:string = "";
    private _phonenum:string = "";
    private _nLeftTime:number = 0;
    private _isGettingCode:boolean = false;
    start () {
        this.closeBtn.node.on("click", this.closeFunc, this);
        this.sendBtn.node.on("click", this.sendFunc, this);
        this.submitBtn.node.on("click", this.submitFunc, this);
    }
    protected onDisable(): void {
        this.clearTimer();
    }
    
    // nType:1为绑定银行卡，2位保存upi
    public initData(nType:number, params:string, phone:string)
    {
        this._nType = nType
        this._params = params
        this._phonenum = phone
        this.initView();
    }
    // 初始化界面
    initView()
    {
        if (this._nType == 1)
        {
           //绑定银行卡的，手机号直接显示
            this.label_mobile.node.active = true;
            this.eb_mobile.node.active = false;
            let phonestring = this._phonenum.slice(0, 3) + "****" + this._phonenum.slice(-3, 10);
            this.label_mobile.string = phonestring;
        }else{
           // 保存upi的，需要输入手机号
            this.label_mobile.node.active = false;
            this.eb_mobile.node.active = true;
        }
    }
   // 验证码计时
    private _timer = null;
    startCodeTimer(){
        this.clearTimer();
        this._nLeftTime = 60;
        this._timer = setInterval(()=>{
            this.sendWord.string = String(this._nLeftTime);
            this._nLeftTime--;
            if(this._nLeftTime < 0){
                this._isGettingCode = false;
                this.sendBtn.interactable = true;
                this.sendWord.string =GlobalLanText.getStr("verificationLayer_string1");
                this.clearTimer();
            }
        },1000);
    }
   // 取消验证码计时
    clearTimer(){
        if(this._timer){
            clearInterval(this._timer);
            this._timer = null
        }
    }
    // 关闭按钮
    closeFunc()
    {
        AudioPlay.getInstance().playWindowSound(0);
        this.node.removeFromParent();
    }
    // 发送按钮
    sendFunc()
    {
        AudioPlay.getInstance().playWindowSound(2);
        if (this._nType == 2)
        {
            // 获取手机号
            this._phonenum = this.eb_mobile.string;
            let isIndiaMobile = false;
            if (this._phonenum.length == 10)
            {
                let firstNum = this._phonenum.slice(0, 1);
                if (firstNum == "6" || firstNum == "7" || firstNum == "8" ||firstNum == "9")
                {
                    isIndiaMobile = true;
                }
            }
            if (!isIndiaMobile)
            {
                ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("verificationLayer_str1"));
                return;
            }
        }
        let self = this;
        let callback = function (isSucc,msg)
        {
            if (true == isSucc)
            {
                if (self != null)
                {
                    ExternalFun.getToastLayer().showToast(1.5,  GlobalLanText.getStr("verificationLayer_str2"));
                    self._nLeftTime = 60;
                    self.sendBtn.interactable = false;
                    self.sendWord.string = String(this._nLeftTime);
                    self._isGettingCode = true;
                    if (self.startCodeTimer)
                    {
                        self.startCodeTimer();
                    }  
                }
            }else{
                if (msg)
                {
                    ExternalFun.getToastLayer().showToast(2, msg);
                }
            }
        }
        let szMachine = MultiPlatform.getInstance().getAndroidID();
        let params = "phoneNumbers=" + this._phonenum + "&prefix=91" + "&machineId=" + szMachine + "&type=303";
        HttpMgr.getInstance().getVerifyCode(params,callback);
    }
    // 提交按钮
    submitFunc()
    {
        AudioPlay.getInstance().playWindowSound(2);
        // 获取验证码
        let codestr = this.eb_opt.string;
        if (codestr == "")
        {
            ExternalFun.getToastLayer().showToast(1.5,GlobalLanText.getStr("verificationLayer_str3"));
            return
        }
        // 设置参数
        let param = this._params + "&smsCode=" + codestr;
        if (this._nType == 2){
            param = param + "&phoneNumber=" + this._phonenum;
        }
        if (this._nType == 1)
        {
            // 绑定银行卡
            let headUrl = PublicDefine.MAIN_URL_HEAD + "/bind/withdrawalsInfo";
            SceneManager.getInstance().showWaitLayer(10);
            HttpMgr.getInstance().sendRequest_fastGet(headUrl, param, (err, pInfo)=>{
                SceneManager.getInstance().hideWaitLayer();
                if (!err)
                {
                    if (pInfo && pInfo.msg)
                    {
                        if (pInfo.msg == "SUCCESS")
                        {
                            ExternalFun.getToastLayer().showToast(2,  GlobalLanText.getStr("verificationLayer_str4"));
                            // 更新提现界面
                            ExternalFun.getEventCenter().emit("UPDATE_WITHDRAW");
                            // 关闭填写界面
                            ExternalFun.getEventCenter().emit("CLOSE_BANK_INFO");
                            this.node.removeFromParent();
                            return
                        }else{
                            ExternalFun.getToastLayer().showToast(2, pInfo.msg);
                            return
                        }
                    }
                }
                ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("verificationLayer_str5"));
            });
        }else{
            // 保存upi
            let headUrl = PublicDefine.MAIN_URL_HEAD + "/bind/upiInfo";
            SceneManager.getInstance().showWaitLayer(10);
            HttpMgr.getInstance().sendRequest_fastGet(headUrl, param, (err, pInfo)=>{
                SceneManager.getInstance().hideWaitLayer();
                if (!err)
                {
                    if (pInfo && pInfo.msg)
                    {
                        if (pInfo.msg == "SUCCESS")
                        {
                            ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("verificationLayer_str6"));
                            // 更新提现界面
                            ExternalFun.getEventCenter().emit("UPDATE_WITHDRAW");
                            // 关闭填写界面
                            ExternalFun.getEventCenter().emit("CLOSE_BANK_INFO");
                            this.node.removeFromParent();
                            return
                    }else{
                        ExternalFun.getToastLayer().showToast(2, pInfo.msg);
                        return
                    }
                }
            }
            ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("verificationLayer_str7"));
            })
        }
    }
}