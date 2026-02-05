import { _decorator, Component, Node, v3,log, Widget } from 'cc';
import { PublicDefine } from '../Model/PublicDefine';
import { CONTRY_TAG } from '../Game/Common/CommonConst';
const { ccclass, property } = _decorator;

@ccclass('LoadingSt')
export class LoadingSt extends Component {

    @property(Node)
    pNode : Node = null;

    @property(Node)
    barBg : Node = null;

    start() {
        log("[LoadingSt] start")
        // log("[LoadingSt] start x", this.pNode.position.x)
        // log("[LoadingSt] start y", this.pNode.position.y)
        if(PublicDefine.M_G_LAN_COUNTRY == CONTRY_TAG.INDIA){
            this.pNode.position = v3(this.pNode.position.x, -207, 0)
            this.barBg.position = v3(this.barBg.position.x, this.pNode.position.y, 0)
        }
    }

    update(deltaTime: number) {
        
    }
}


