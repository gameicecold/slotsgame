import { _decorator, assetManager, builtinResMgr, Button, Component, Label, log, Node, RichText, Sprite } from 'cc';
import { ExternalFun } from 'db://assets/Script/External/ExternalFun';
import { GlobalUserItem } from 'db://assets/Script/Model/GlobalUserItem';
import { PublicDefine } from 'db://assets/Script/Model/PublicDefine';
import SceneManager from 'db://assets/Script/Model/SceneManager';
import { HttpMgr } from 'db://assets/Script/Net/HttpMgr';
import { HUITYPE, PersistRootMgr } from '../../public/PersistRootMgr';
import HallGetCash from '../HallGetCash';
import { HallHttpDataMgr } from '../../External/HallDataMgr';
import { GlobalLanText } from 'db://assets/Script/Lan/GlobalLanText';
const { ccclass, property } = _decorator;

@ccclass('VipNewItem')
export class VipNewItem extends Component {

    @property(Label)
    lbTxtStr: Label = null

    @property(Node)
    collectedBtn: Node = null

    @property(Node)
    unCollectedBtn: Node = null

    @property(Sprite)
    vipShowPic: Sprite = null;

    @property(RichText)
    vipInfoText: RichText = null;

    @property(Label)
    vipTitleLb: Label = null;

    private m_vipInfo = null;
    start() {
        this.collectedBtn.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this)

        // this.m_vipInfo = HallHttpDataMgr.getInstance().hallvipInfo;
    }

    public m_canGetAward = true;
    public m_canCollect = true;
    public m_currentChoiceLv = 0;

    onBtnCallBack(event) {
        if (this.m_canGetAward) {
            if (this.m_currentChoiceLv >= 2) {
                ExternalFun.getTipLayer().showTip(GlobalLanText.getStr("vipNewStr"), null, 1)
                return
            }
            if (!this.m_canCollect) {
                ExternalFun.getTipLayer().showTip(GlobalLanText.getStr("vipNewStr"), null, 1)
                return
            }
            this.reqGetAward()
        }
    }

    reqGetAward() {
        SceneManager.getInstance().showWaitLayer(10);
        HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "/vip/get/award", "userId=" + GlobalUserItem.dwUserID, (err, info) => {
            SceneManager.getInstance().hideWaitLayer()
            log("[showVipNewLayer] info", info)
            if (!err && info) {
                if (info.code == 200) {

                    ExternalFun.getEventCenter().emit("GET_VIP_NEW_AWARD_INFO")
                    // 刷新vip
                    ExternalFun.getEventCenter().emit("REFRESH_MY_VIP_FRAME")

                } else {
                    ExternalFun.getToastLayer().showToast(1.5, info.msg)
                }
            } else {
                log("[getVipLevelInfo] http error")
            }
        })
    }

    update(deltaTime: number) {

    }

    showVipLev(nLevel = 1, lvMoney = 0) {

        this.m_currentChoiceLv = nLevel;
        let str1 = GlobalLanText.getStr("vipNewStr1")
        let str2 = `<color=#b85404>1. احصل على باقة VIP1 النقدية
2. زد فرصك في الفوز بجوائز الألعاب الكبرى
3. الحد الأقصى للسحب اليومي: 100 جنيه مصري</color>`

        // let str3 = "1. احصل على باقة VIP2 النقدية"
        if (nLevel > 1) {
            str1 = GlobalUserItem.getCurrentTagStr() + "100"
            str2 = `<color=#b85404>1. احصل على باقة VIP${nLevel} النقدية
2. عزز فرصك في الفوز بجوائز الألعاب الكبرى
3. الحد الأقصى للسحب اليومي: لا يوجد حد أقصى للسحب</color>`;


        }

        // this.vipInfoText.string = `<color=#b85404>1. Get VIP${nLevel} cash package
        // 2. Increase your chances of winning game jackpots
        // 3. Maximum daily withdrawal amount: </color><color=#ff0000> ${str1} </color>`

//         this.vipInfoText.string = `<color=#b85404>1. احصل على باقة نقدية VIP${nLevel}
// 2. زد من فرصك في ربح جوائز اللعبة الكبرى
// 3. الحد الأقصى للسحب اليومي: </color><color=#ff0000> ${str1} </color>`

        this.vipInfoText.string = str2

        this.vipTitleLb.string = `امتيازات VIP${nLevel} `

        this.vipShowPic.spriteFrame = ExternalFun.getSingleSpriteFrame(`newpic/viplevelpic/vip_icon_${nLevel}`, assetManager.getBundle("Hall"))

        this.lbTxtStr.string = GlobalUserItem.getCurrentTagStr() + lvMoney;

        // if (nLevel >= 2) {
        //     this.collectedBtn.active = true;
        //     this.unCollectedBtn.active = false;
        //     this.m_canGetAward = true
        //     let mtStr = this.m_canGetAward ? `ui-sprite-material` : `ui-sprite-gray-material`
        //     this.collectedBtn.getComponent(Sprite).customMaterial = builtinResMgr.get(mtStr)
        // } else {
        //     this.updateVStatus()
        // }

        this.updateVStatus()
    }

    updateGData(info) {
        this.m_vipInfo = info;
    }

    updateVStatus() {
        let vStatus = this.m_vipInfo.vIP1status
        // this.m_canGetAward = vStatus == 1;
        if (this.m_currentChoiceLv >= 2) {
            this.collectedBtn.active = true;
            this.unCollectedBtn.active = false;
            this.m_canGetAward = true
            let mtStr = this.m_canGetAward ? `ui-sprite-material` : `ui-sprite-gray-material`
            this.collectedBtn.getComponent(Sprite).customMaterial = builtinResMgr.get(mtStr)
        } else {
            if (vStatus == 2) {
                this.collectedBtn.active = false
                this.unCollectedBtn.active = true
            } else {
                this.collectedBtn.active = true
                this.unCollectedBtn.active = false

                this.m_canCollect = vStatus == 1;
                this.m_canGetAward = true
                let mtStr = this.m_canGetAward ? `ui-sprite-material` : `ui-sprite-gray-material`
                this.collectedBtn.getComponent(Sprite).customMaterial = builtinResMgr.get(mtStr)
            }
        }

    }
}


