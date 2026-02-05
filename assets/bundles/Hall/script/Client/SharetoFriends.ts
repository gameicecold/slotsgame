import { _decorator, Component, Node, sys } from 'cc';
import { AudioPlay } from 'db://assets/Script/External/AudioPlay';
import { ExternalFun } from 'db://assets/Script/External/ExternalFun';
import { MultiPlatform } from 'db://assets/Script/External/MultiPlatform';
import { GlobalLanText } from 'db://assets/Script/Lan/GlobalLanText';
const { ccclass, property } = _decorator;

@ccclass('SharetoFriends')
export class SharetoFriends extends Component {

    @property(Node)
    m_closeBtn:Node = null;

    @property(Node)
    m_upVipBtn:Node = null;

    @property(Node)
    m_copyBtn:Node = null;

    @property(Node)
    m_shareTg:Node = null;

    @property(Node)
    m_shareWp:Node = null;

    @property(Node)
    m_shareFb:Node = null;
    

    private m_shareStr = `Halo teman-teman, kamu bisa mendapatkan uang tunai gratis senilai Rp50.000 hanya dengan mengikuti permainan. Ada banyak kesempatan untuk memenangkan hadiah besar dalam permainan dan menarik kemenanganmu. Tautan unduhan: 
https://cashslots.cash-slots.com/cashslots.apk`

    private m_copeStr = `أصدقائي، انضموا إلينا واحصلوا على 1800 جنيه مصري نقدًا مجانًا! هناك أيضًا فرص عديدة للفوز بجوائز قيّمة، ويمكنك سحب أرباحك. رابط التحميل: https://cashingslots.com/tt.html`

    start() {

        this.m_closeBtn.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this);
        this.m_upVipBtn.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this);
        this.m_shareTg.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this);
        this.m_shareWp.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this);
        this.m_shareFb.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this);

        this.m_copyBtn.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this);
    }

    onBtnCallBack(event){
        let tg = event.target
        AudioPlay.getInstance().playWindowSound(1);

        if(tg == this.m_closeBtn){
            this.node.removeFromParent()
        }else if(tg == this.m_upVipBtn){
            this.node.removeFromParent()
            ExternalFun.getEventCenter().emit("OPEN_VIP_CENTER_LAYER")
        }else if(tg == this.m_shareTg){
            if(sys.isBrowser){
                // only copy
                MultiPlatform.getInstance().copyToClipboard(this.m_copeStr)
                ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("ufousmeInfo_str2"));
                return
            }
            MultiPlatform.getInstance().shareWithFriend(2, this.m_copeStr)
        }else if(tg == this.m_shareWp){
            if(sys.isBrowser){
                // only copy
                MultiPlatform.getInstance().copyToClipboard(this.m_copeStr)
                ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("ufousmeInfo_str2"));
                return
            }

            MultiPlatform.getInstance().shareWithFriend(1, this.m_copeStr)
        }else if(tg == this.m_shareFb){

            if(sys.isBrowser){
                // only copy
                MultiPlatform.getInstance().copyToClipboard(this.m_copeStr)
                ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("ufousmeInfo_str2"));
                return
            }

            MultiPlatform.getInstance().shareWithFriend(0, this.m_copeStr)
        }else if(tg == this.m_copyBtn){
            MultiPlatform.getInstance().copyToClipboard(this.m_copeStr)
            ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("ufousmeInfo_str2"));
        }

    }

    update(deltaTime: number) {
        
    }
}


