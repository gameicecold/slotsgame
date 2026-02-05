import { _decorator, Component, EditBox, instantiate, Label, log, Node, Prefab, randomRange, ScrollView, sys, tween, v3 } from 'cc';
import { GlobalLanText } from 'db://assets/Script/Lan/GlobalLanText';
import { HallHttpDataMgr } from '../External/HallDataMgr';
import { GlobalUserItem } from 'db://assets/Script/Model/GlobalUserItem';
import GameTool from 'db://assets/Script/Game/GameTool';
import { PublicDefine } from 'db://assets/Script/Model/PublicDefine';
import { HttpMgr } from 'db://assets/Script/Net/HttpMgr';
import { MultiPlatform } from 'db://assets/Script/External/MultiPlatform';
import SceneManager from 'db://assets/Script/Model/SceneManager';
import { ExternalFun } from 'db://assets/Script/External/ExternalFun';
import { WithDrawShowItem } from './WithDrawShowItem';
import { WithDrawTipLayer } from './WithDrawTipLayer';
const { ccclass, property } = _decorator;

@ccclass('WithDrawMoney')
export class WithDrawMoney extends Component {

    @property(Node)
    Gold_lb: Node = null

    @property(Node)
    close_btn: Node = null

    @property(Node)
    withDrawBtn: Node = null

    @property(Node)
    historyBtn: Node = null;

    // @property(Node)
    // moneyChoice:Node = null;

    @property(EditBox)
    inputBankCount: EditBox = null

    @property(EditBox)
    inputName: EditBox = null

    @property(EditBox)
    inputEmail: EditBox = null

    @property(EditBox)
    inputPhoneNum: EditBox = null

    @property(EditBox)
    inputWallName:EditBox = null;

    @property(Node)
    choiceMoney: Node = null;

    @property(Label)
    choiceMoneyLb: Label = null;

    @property(ScrollView)
    moneyCView: ScrollView = null;

    @property(Node)
    moneyItem: Node = null;

    @property(Prefab)
    recordPre: Prefab = null;

    // @property(Node)
    // bankNameBtn: Node = null;

    @property(ScrollView)
    bankNameList: ScrollView = null;

    @property(Node)
    bankNameItem: Node = null;

    // @property(Label)
    // bankNameLb: Label = null;

    @property(Node)
    leftPanel1: Node = null

    @property(Node)
    leftPanel2: Node = null

    @property(Node)
    withDrawTipla:Node = null;

    @property(Node)
    choiceMoney1:Node = null;

    @property(Label)
    firstLbIn:Label = null;

    @property(Prefab)
    m_sharetofriends:Prefab = null;

    // @property(Node)
    // bankNameBtn1:Node = null;

    private m_showMoneyC = false
    private m_showBankName = false
    private m_seleBankIndex = 0;
    private m_choiceMoneyNum = 0;
    private _withdrawInfo = null;
    start() {

        this._withdrawInfo = HallHttpDataMgr.getInstance().withdrawInfo

        // this.m_bankNameList = HallHttpDataMgr.getInstance().withDrawNameList
        this.Gold_lb.getComponent(Label).string = GlobalUserItem.getCurrentTagStr() + GameTool.getGoldText(GlobalUserItem.lUserScore)

        this.firstLbIn.string = `إجمالي المبلغ الذي يمكن سحبه:${GlobalUserItem.lUserScore} جنيه مصري`
        this.moneyCView.node.parent.active = false
        this.m_choiceMoneyNum = 100;
        this.m_seleBankIndex = 0;

        this.close_btn.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this);
        this.withDrawBtn.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this);
        this.historyBtn.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this);
        this.choiceMoney.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this);
        // this.bankNameBtn.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this);

        this.choiceMoney1.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this);
        // this.bankNameBtn1.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this);

        // this.reqBankName()
        this.initMoneyList()

        this.initLeftPanelRun()

        // this.initBankNameList()

        this.initWithDrawInfo()
    }

    update(deltaTime: number) {

    }

    onBtnCallBack(event) {
        let tg = event.target

        if (tg == this.close_btn) {
            this.node.removeFromParent()

            ExternalFun.getEventCenter().emit("CLOSE_POP_SHOW_OTHER")
        } else if (tg == this.withDrawBtn) {
            // 提现 todo
            this.onWithDrawCb()
        } else if (tg == this.historyBtn) {
            // 历史记录
            this.onHistoryCb()
        } else if (tg == this.choiceMoney || tg == this.choiceMoney1) {
            this.m_showMoneyC = !this.m_showMoneyC;
            this.choiceMoney.angle = this.m_showMoneyC ? 180 : 0;
            this.moneyCView.node.parent.active = this.m_showMoneyC;

        } 
        // else if (tg == this.bankNameBtn || tg == this.bankNameBtn1) {
        //     // if (this.m_bankNameList.length <= 0) {
        //     //     // wait
        //     //     return
        //     // }
        //     // this.m_showBankName = !this.m_showBankName;
        //     // this.bankNameBtn.angle = this.m_showBankName ? 180 : 0;
        //     // this.bankNameList.node.parent.active = this.m_showBankName;
        // }
    }
    // 100、500 、1000、1500、2500、5000、10000
    private m_moneyCInfo = [100, 500, 1000, 1500, 2500, 5000, 10000]
    private m_bankNameList = []
    initMoneyList() {
        for (let index = 0; index < this.m_moneyCInfo.length; index++) {
            const element = this.m_moneyCInfo[index];
            let itm = instantiate(this.moneyItem)
            itm["moneyText"] = element;
            itm.active = true
            itm.getChildByName("txt").getComponent(Label).string = GlobalLanText.getStr("public_coin_str") + element + ""
            itm.position = v3(0, 0, 0)
            itm.on(Node.EventType.TOUCH_END, this.onBtnCallBackItem, this);
            this.moneyCView.content.addChild(itm)
        }
    }

    onBtnCallBackItem(event) {
        let tg = event.target;
        let mTxt = tg["moneyText"]
        this.m_choiceMoneyNum = Number(mTxt);
        this.choiceMoneyLb.string = GlobalLanText.getStr("public_coin_str") + mTxt;

        this.m_showMoneyC = false;
        this.choiceMoney.angle = this.m_showMoneyC ? 180 : 0;
        this.moneyCView.node.parent.active = this.m_showMoneyC;

        sys.localStorage.setItem("withdraw_moneyIndex", this.m_choiceMoneyNum)
    }

    onWithDrawCb() {
        log("[onWithDrawCb]")
        // check first
        this.sendWithdraw()
    }

    onHistoryCb() {
        
        this.reqBillAgain(()=>{
            let pItem = instantiate(this.recordPre)
            pItem.position = v3(0, 0, 0)
            this.node.addChild(pItem)
        })
    }

    reqBankName() {
        let httphdUrl = PublicDefine.MAIN_URL_HEAD + "/bind/getBankName";
        let params = "userId=" + GlobalUserItem.dwUserID;
        HttpMgr.getInstance().sendRequest_fastGet(httphdUrl, params, (err, pInfo) => {
            if (!err && pInfo) {
                // 存储数据
                log("[reqBankName] info", pInfo)
                this.m_bankNameList = pInfo.data

                this.initBankNameList()
            }
        })
    }

    initBankNameList() {
        for (let index = 0; index < this.m_bankNameList.length; index++) {
            const element = this.m_bankNameList[index];
            let itm = instantiate(this.bankNameItem)
            itm["bankNameIndex"] = index;
            itm.active = true
            itm.getChildByName("txt").getComponent(Label).string = element + ""
            itm.position = v3(0, 0, 0)
            itm.on(Node.EventType.TOUCH_END, this.onBtnCallBackItem1, this);
            this.bankNameList.content.addChild(itm)
        }
    }
    onBtnCallBackItem1(event) {
        // let tg = event.target
        // this.m_seleBankIndex = Number(tg["bankNameIndex"])

        // this.bankNameLb.string = this.m_bankNameList[this.m_seleBankIndex] + ""

        // this.m_showBankName = false;
        // this.bankNameBtn.angle = this.m_showBankName ? 180 : 0;
        // this.bankNameList.node.parent.active = this.m_showBankName;
        // sys.localStorage.setItem("withdraw_bankName", this.m_seleBankIndex)
    }

    initWithDrawInfo() {
        let a1 = sys.localStorage.getItem("withdraw_accountNumber")
        // let b1 = sys.localStorage.getItem("withdraw_bankName") || 0
        let p1 = sys.localStorage.getItem("withdraw_phoneNumber")
        let e1 = sys.localStorage.getItem("withdraw_email")
        let n1 = sys.localStorage.getItem("withdraw_name")
        let m1 = sys.localStorage.getItem("withdraw_moneyIndex")

        let w1 = sys.localStorage.getItem("wallet_name")

        if(w1){
            this.inputWallName.string = w1;
        }

        if(a1){
            this.inputBankCount.string = a1;
        }

        // if(b1){
        //     let bN = this.m_bankNameList[b1]
        //     this.bankNameLb.string = bN
        //     this.m_seleBankIndex = b1;
        //     // this.inp.string = a1;
        // }

        if(p1){
            this.inputPhoneNum.string = p1;
        }

        if(e1){
            this.inputEmail.string = e1;
        }

        if(n1){
            this.inputName.string = n1;
        }

        if(m1){
            this.m_choiceMoneyNum = m1
            this.choiceMoneyLb.string = GlobalLanText.getStr("public_coin_str") + m1;
        }
    }

    sendWithdraw() {
        // log("[sendWithdraw] this._curNum;", this._curNum)
        // let self = this;
        // if (this.m_bankNameList.length <= 0) {
        //     log("[sendWithdraw] not found the name")
        //     return
        // }
        // let bankName = this.m_bankNameList[this.m_seleBankIndex]
        let bankName = this.inputWallName.string.trim()
        let accountNum = this.inputBankCount.string.trim();
        let phoneNum = this.inputPhoneNum.string.trim();
        let email1 = this.inputEmail.string.trim();
        // todo 未使用
        let name = this.inputName.string.trim();

        if (phoneNum.length <= 0) {
            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithBack_str13"));
            return
        }

        if (accountNum.length <= 0) {
            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithBack_str6"));
            return
        }

        if (email1.length <= 0) {
            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithBack_str16"));
            return
        }

        if(name.length <= 0 || bankName.length <= 0){
            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithBack_str10"));
            return
        }

        let amount = this.m_choiceMoneyNum;
        let headUrl = PublicDefine.MAIN_URL_HEAD + "/pay/fastWithdrawalsNew";
        // let pageIndex = this._backType == "bank" ? 0: 1;
        let params = []
        params.push("userId=" + GlobalUserItem.dwUserID)
        params.push("amount=" + amount)
        params.push("machineId=" + MultiPlatform.getInstance().getAndroidID())
        params.push("dynamicPassword=" + GlobalUserItem.szDynamicPass)
        params.push("cashOutType=0")
        // accountNumber 银行卡号 
        // bankName银行名字（从上面那个接口拿）  phoneNumber电话号
        // email 邮箱
        params.push("accountNumber=" + accountNum)
        params.push("bankName=" + bankName)
        params.push("phoneNumber=" + phoneNum)
        params.push("email=" + email1)
        params.push("userName=" + name)


        sys.localStorage.setItem("withdraw_accountNumber", accountNum)
        // sys.localStorage.setItem("withdraw_bankName", this.m_seleBankIndex)
        sys.localStorage.setItem("withdraw_phoneNumber", phoneNum)
        sys.localStorage.setItem("withdraw_email", email1)
        sys.localStorage.setItem("withdraw_name", name)
        sys.localStorage.setItem("wallet_name", bankName)

        // let params = "userId=" + GlobalUserItem.dwUserID + "&amount=" + amount + "&machineId=" + MultiPlatform.getInstance().getAndroidID()
        //     + "&dynamicPassword=" + GlobalUserItem.szDynamicPass + "&cashOutType=0";
        SceneManager.getInstance().showWaitLayer(10);
        HttpMgr.getInstance().sendRequest_fastGet(headUrl, params.join("&"), (err, pInfo) => {
            SceneManager.getInstance().hideWaitLayer();
            log("[sendWithdraw] pInfo", pInfo)
            if (!err) {
                
                // NO_UNPAID("1","未付费玩家去提现"),
                // SUCCESS("2","提现成功"),
                // OVER_100("3","超过100元"),
                // ALREADY_WITHDRAWN_ONCE("4","再次提现"),
                // UNDER_REVIEW("5","审核中"),
                // NO_USER_INFO("6","用户无绑定信息")
                if(pInfo.msg == "SUCCESS"){
                    this.withDrawTipla.active = true
                    this.withDrawTipla.getComponent(WithDrawTipLayer).setShowType(2,1)
                    this.withDrawTipla.getComponent(WithDrawTipLayer).setTexttip(pInfo.data)
                    this.withDrawTipla.getComponent(WithDrawTipLayer).setMfun(()=>{
                        this.node.active = false
                    })
                }else{
                    let iTg = Number(pInfo.msg)
                    let retType = iTg
                    // if(retType == 1){
                    //     let pb = instantiate(this.m_sharetofriends)
                    //     this.node.addChild(pb)
                    //     return
                    // }

                    this.withDrawTipla.active = true
                    // if(retType == 1){
                    //     this.withDrawTipla.getComponent(WithDrawTipLayer).setShowType(1,0)
                    // }else{
                        
                    //     this.withDrawTipla.getComponent(WithDrawTipLayer).setShowType(2, retType - 1)
                    // }
                    this.withDrawTipla.getComponent(WithDrawTipLayer).setShowType(2, retType - 1)
                    // test
                    // pInfo.code = 500
                    // if(pInfo.code == 501){
                    //     // 未充值玩家
                    //     this.withDrawTipla.getComponent(WithDrawTipLayer).setShowType()
                    // }else{
                    //     this.withDrawTipla.getComponent(WithDrawTipLayer).setShowType(2)
                    // }

                    // this.withDrawTipla.getComponent(WithDrawTipLayer).setTexttip(pInfo.msg)

                    this.withDrawTipla.getComponent(WithDrawTipLayer).setMfun(()=>{
                        this.node.active = false
                    })
                }
                return
                if (pInfo.msg == "SUCCESS") {
                    // ExternalFun.getToastLayer().showToast(1.5, pInfo.data);
                    // 请求提现信息
                    // 记录这些信息
                    this.withDrawTipla.active = true
                    this.withDrawTipla.getComponent(WithDrawTipLayer).setShowType(2,1)
                    this.withDrawTipla.getComponent(WithDrawTipLayer).setTexttip(pInfo.data)
                    this.withDrawTipla.getComponent(WithDrawTipLayer).setMfun(()=>{
                        this.node.active = false
                    })

                } else {
                    // if (String(pInfo.msg) == "666") {
                    //     let message = GlobalLanText.getStr("withBack_str1")
                    //     // 重新打开该界面，弹框
                    //     //                 QueryExit:create(
                    //     //                     message,
                    //     //                     function(bReTry)
                    //     //                         self._scene:showWithDrawal()
                    //     //                     end,
                    //     //                     false
                    //     //                 ):setCanTouchOutside(true):addTo(self, yl.MAX_INT)
                    //     ExternalFun.getToastLayer().showToast(1.5, message);
                    // } else {
                    //     ExternalFun.getToastLayer().showToast(1.5, pInfo.msg);
                    // }
                    // ExternalFun.getTipLayer().showTip(pInfo.msg, null, 2)

                    

                    // 0-4
                    let retType = 0

                    this.withDrawTipla.active = true
                    if(retType == 1){
                        this.withDrawTipla.getComponent(WithDrawTipLayer).setShowType(1,0)
                    }else{
                        
                        this.withDrawTipla.getComponent(WithDrawTipLayer).setShowType(2, retType - 1)
                    }
                    // test
                    // pInfo.code = 500
                    // if(pInfo.code == 501){
                    //     // 未充值玩家
                    //     this.withDrawTipla.getComponent(WithDrawTipLayer).setShowType()
                    // }else{
                    //     this.withDrawTipla.getComponent(WithDrawTipLayer).setShowType(2)
                    // }

                    // this.withDrawTipla.getComponent(WithDrawTipLayer).setTexttip(pInfo.msg)

                    this.withDrawTipla.getComponent(WithDrawTipLayer).setMfun(()=>{
                        this.node.active = false
                    })

                }
            } else {
                ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("withBack_str2"));
                // ExternalFun.getTipLayer().showTip(GlobalLanText.getStr("withBack_str2"), null, 2)
            }
        });

    }

    reqBillAgain(cb) {
        let self = this;
        let nTime = Math.floor(new Date().getTime() / 1000);
        let httphdUrl = PublicDefine.MAIN_URL_HEAD + "/pay/bill";
        let params = "userId=" + GlobalUserItem.dwUserID + "&time=" + nTime + "&signature=" + GlobalUserItem.getPaySignature(nTime);
        SceneManager.getInstance().showWaitLayer(10);
        HttpMgr.getInstance().sendRequest_fastGet(httphdUrl, params, (err, pInfo) => {
            SceneManager.getInstance().hideWaitLayer()
            if (!err && pInfo) {
                // 存储数据
                let pData = pInfo.data;
                HallHttpDataMgr.getInstance().withdrawInfo = pData;
                log("[reqBillAgain]", JSON.stringify(pData))
                if(cb){
                    cb()
                }
                // input file?
            }
        })
    }

    getCustomDate(): string {
        const now = new Date();

        const maxDays = 15;

        // 从 0 到 14 之间随机天数
        const randomOffset = Math.floor(Math.random() * maxDays);

        const randomDate = new Date();
        randomDate.setDate(now.getDate() - randomOffset);

        const year = randomDate.getFullYear();
        const month = randomDate.getMonth() + 1; // 月份是从 0 开始的，所以 +1
        const day = randomDate.getDate();


        // const hours = String(now.getHours()).padStart(2, '0');
        const random = Math.floor(Math.random() * 24) + 1;
        const hours = String(random).padStart(2, '0');

        const random1 = Math.floor(Math.random() * 60);
        const random2 = Math.floor(Math.random() * 60);

        const minutes = String(random1).padStart(2, '0');
        const seconds = String(random2).padStart(2, '0');


        // const minutes = String(now.getMinutes()).padStart(2, '0');
        // const seconds = String(now.getSeconds()).padStart(2, '0');

        // return `${year} ${month}-${day} ${hours}:${minutes}:${seconds}`;
        return `${day}/${month}/${year} ${hours}:${minutes}`
    }
    getRName() {
        let r1 = Math.floor(Math.random() * 10);
        let r2 = Math.floor(Math.random() * 10);
        let r3 = Math.floor(Math.random() * 10);
        let r4 = Math.floor(Math.random() * 10);

        return `gue*****${r1}${r2}${r3}${r4}`

    }

    getRandomInt(min, max) {
        return (Math.floor(Math.random() * (max - min + 1)) + min);
    }

    generalInfo() {
        let info = []
        // 日期
        // 玩家 名称
        // 金额
        let str1 = this.getCustomDate()
        info.push(str1)
        info.push(this.getRName());
        // let r1 = Math.floor(Math.random() * this.m_moneyCInfo.length);
        // let str2 = this.m_moneyCInfo[r1] || this.m_moneyCInfo[0]
        let str2 = Math.floor(this.getRandomInt(100, 10000)/100)*100;

        info.push(GlobalUserItem.getCurrentTagStr() + str2);
        return info;
    }

    initFirst() {
        for (let index = 0; index < this.leftPanel1.children.length; index++) {
            let elementNode = this.leftPanel1.children[index];
            let info = this.generalInfo()
            elementNode.getComponent(WithDrawShowItem).setItemInfo(info[0], info[1], info[2])
        }

    }

    initFirst1() {
        for (let index = 0; index < this.leftPanel2.children.length; index++) {
            let elementNode = this.leftPanel2.children[index];
            let info = this.generalInfo()
            elementNode.getComponent(WithDrawShowItem).setItemInfo(info[0], info[1], info[2])
        }
    }


    initLeftPanelRun() {
        this.initFirst()
        this.initFirst1()

        // let rDir = 20
        let Tmd = 8;
        let ani = tween()
            .by(Tmd, { position: v3(0, 421, 0) })
            .call(() => {
                if (this.leftPanel1.position.y >= 420) {
                    this.leftPanel1.position = v3(0, - 420, 0)
                    this.initFirst()
                }

                // if(this.leftPanel2.position.y >= 420){
                //     this.leftPanel2.position = v3(0, - 420, 0)
                //     this.initFirst1()
                // }
            })

        let ani1 = tween()
            .by(Tmd, { position: v3(0, 421, 0) })
            .call(() => {
                // if(this.leftPanel1.position.y >= 420){
                //     this.leftPanel1.position = v3(0, - 420, 0)
                //     this.initFirst()
                // }

                if (this.leftPanel2.position.y >= 420) {
                    this.leftPanel2.position = v3(0, - 420, 0)
                    this.initFirst1()
                }
            })

        tween(this.leftPanel1).repeatForever(ani).start()



        tween(this.leftPanel2).repeatForever(ani1).start()
        // ani2.target(this.leftPanel2).start()
    }
}


