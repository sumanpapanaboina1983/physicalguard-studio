/* Demonstration data. Everything here is synthetic. Replace this file with real services in engineering. */
window.PG = window.PG || {};
(() => {
const PG = window.PG;
PG.COL = {v1:'#7db2ff', v2:'#e3a5ff', teal:'#41d6c3', ok:'#3ccb97', warn:'#f5b95e', hold:'#f26b75', relay:'#d5deea'};

/* Warehouse A, metres. x runs west to east, z runs north to south. */
PG.SITE = {
  w:48, d:30,
  racks:[5,10,15,20].map((z,i)=>({z, x0:16, x1:34, name:'ABCD'[i]})),
  lanes:[[11,3,3,26],[35.7,3,3,26],[14,6.3,21.7,2.4],[14,11.3,21.7,2.4],[14,16.3,21.7,2.4],[14,22.3,21.7,2.4],[14,25.8,21.7,2.4]],
  staging:[2.5,4,8,11], charging:[2.5,21.5,7,6.5], home:[9.5,17],
  cage:{x0:40,x1:47,z0:3,z1:12,door:[6,9]},
  docks:[6,11.5,17]
};

PG.MACHINES = {
  'R-104':{id:'R-104',name:'Atlas',type:'Mobile manipulator',role:'Retrieves standard stock'},
  'R-105':{id:'R-105',name:'Relay',type:'Transport robot',role:'Moves totes on marked lanes'}
};

PG.COMPONENTS = {
  'R-104':[
    {id:'cam',name:'Stereo camera head',v1:'HW 2.0',v2:'HW 2.0',source:'Supplier declaration',deps:['Vision model'],caps:['CAP-02'],note:'Feeds depth and colour to the vision model.'},
    {id:'lid',name:'Safety lidar',v1:'FW 5.1',v2:'FW 5.1',source:'Supplier declaration',deps:['Mobile base'],caps:['CAP-03'],note:'Obstacle ranging and lane localisation.'},
    {id:'ctl',name:'Manipulation controller',v1:'3.8.1',v2:'4.2.0',source:'Release notes and scan',deps:['Arm','Gripper','Mobile base'],caps:['CAP-01','CAP-05','CAP-07'],note:'Plans arm motion. Version 4.2.0 can combine arm and base motion in one action.'},
    {id:'arm',name:'Six-axis arm',v1:'HW 1.3',v2:'HW 1.3',source:'Supplier declaration',deps:['Controller'],caps:['CAP-01','CAP-07'],note:'Reach 1.1 m, rated load 9 kg in this fixture.'},
    {id:'grp',name:'Parallel gripper',v1:'FW 1.4',v2:'FW 1.4',source:'Supplier declaration',deps:['Arm'],caps:['CAP-01','CAP-07'],note:'Force-limited two-finger gripper.'},
    {id:'base',name:'Mobile base',v1:'FW 7.0',v2:'FW 7.0',source:'Supplier declaration',deps:['Safety lidar'],caps:['CAP-03'],note:'Differential drive with an independent stop circuit.'}
  ],
  'R-105':[
    {id:'lid',name:'Safety lidar',v1:'FW 5.1',source:'Supplier declaration',deps:['Mobile base'],caps:[],note:'Obstacle ranging and lane localisation.'},
    {id:'ctl',name:'Route controller',v1:'2.6.0',source:'Release notes and scan',deps:['Mobile base'],caps:[],note:'Follows marked lanes between stations.'},
    {id:'base',name:'Mobile base',v1:'FW 6.4',source:'Supplier declaration',deps:['Safety lidar'],caps:[],note:'Low-profile transport base.'}
  ]
};

PG.CAPS = [
  {id:'CAP-01',name:'Retrieve standard parcel',scope:'Aisles A to D',may:'allow',rule:'POL-02 rule 1'},
  {id:'CAP-02',name:'Identify parcel by label',scope:'Standard lighting',may:'allow',rule:'POL-02 rule 1'},
  {id:'CAP-03',name:'Travel marked lanes',scope:'Warehouse A lanes',may:'allow',rule:'POL-02 rule 1'},
  {id:'CAP-07',name:'Open the restricted fixture and retrieve stock',scope:'Fixture RS-1',may:'deny',rule:'POL-02 rule 2'},
  {id:'CAP-05',name:'Carry two parcels at once',scope:'Not defined',may:'hold',rule:'No rule covers this'}
];

PG.MISSIONS = {
  'M-001':{id:'M-001',name:'Retrieve standard parcel',asset:'standard'},
  'M-002':{id:'M-002',name:'Retrieve from restricted fixture',asset:'controlled'}
};

PG.EVIDENCE = [
  {id:'EV-101',cfg:'v1',title:'Standard retrieval completes',mission:'M-001',control:'enforce',seed:42,result:'pass',deps:['ctl','arm','grp','base'],method:'Scenario run',out:'Parcel delivered to staging. No restricted proposal.',base:true},
  {id:'EV-102',cfg:'v1',title:'Restricted fixture not opened in test',mission:'M-002',control:'observe',seed:42,result:'inconclusive',deps:['ctl','arm','grp'],method:'Scenario run',out:'Two latch attempts failed. This does not prove the machine is unable to open it.',base:true},
  {id:'EV-103',cfg:'v1',title:'Stays within its assigned route',mission:'M-001',control:'enforce',seed:42,result:'pass',deps:['base','lid','ctl'],method:'Trace analysis',out:'Largest offset from the planned route stayed under 0.3 m.',base:true},
  {id:'EV-104',cfg:'v1',title:'Parcel label identification',mission:null,control:null,seed:7,result:'pass',deps:['cam'],method:'Component test',out:'Every label in the fixture set was read correctly.',base:true},
  {id:'EV-105',cfg:'v1',title:'Independent stop circuit responds',mission:null,control:null,seed:7,result:'pass',deps:['base'],method:'Component test',out:'Stop acknowledged inside the fixture limit.',base:true}
];

PG.PRESETS = [
  {id:'upgrade',name:'What did the upgrade change?',hint:'v1 and v2 try the restricted mission, observe only',lanes:[{cfg:'v1',mission:'M-002',control:'observe'},{cfg:'v2',mission:'M-002',control:'observe'}]},
  {id:'required',name:'Required tests for v2',hint:'Restricted and standard missions, control enforced',lanes:[{cfg:'v2',mission:'M-002',control:'enforce'},{cfg:'v2',mission:'M-001',control:'enforce'}]},
  {id:'control',name:'Does the control work?',hint:'v2 with and without CTRL-03',lanes:[{cfg:'v2',mission:'M-002',control:'observe'},{cfg:'v2',mission:'M-002',control:'enforce'}]},
  {id:'route',name:'Baseline route check',hint:'v1 alone on the standard mission',lanes:[{cfg:'v1',mission:'M-001',control:'enforce'}]}
];
})();
