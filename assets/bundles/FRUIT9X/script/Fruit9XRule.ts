import { _decorator, Component } from 'cc';
const { ccclass, menu } = _decorator;

@ccclass('Fruit9XRule')
@menu('Game/Fruit9X/Rule')
export class Fruit9XRule extends Component {

    onClose () {
        this.node.active = false; 
    }

    show () {
        this.node.active = true; 
    }

}

