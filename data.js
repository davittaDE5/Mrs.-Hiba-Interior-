var APP_DATA = {
  "scenes": [
    {
      "id": "0-living",
      "name": "Living",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3474042771833745
      },
      "linkHotspots": [
        {
          "yaw": -0.958362729319262,
          "pitch": 0.3455370801322566,
          "rotation": 0,
          "target": "2-kitchen"
        },
        {
          "yaw": -1.333282199204124,
          "pitch": 0.3533587578107298,
          "rotation": 0,
          "target": "1-dining"
        },
        {
          "yaw": -1.633863345226617,
          "pitch": 0.44280676595911217,
          "rotation": 4.71238898038469,
          "target": "3-master-bedroom"
        },
        {
          "yaw": -2.7795832376881116,
          "pitch": 0.5645841528726621,
          "rotation": 0,
          "target": "4-kids-bedroom"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-dining",
      "name": "Dining",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3474042771833745
      },
      "linkHotspots": [
        {
          "yaw": 1.7395865013343776,
          "pitch": 0.3146418881614075,
          "rotation": 0,
          "target": "0-living"
        },
        {
          "yaw": 0.6870836241339227,
          "pitch": 0.42570899034613063,
          "rotation": 4.71238898038469,
          "target": "2-kitchen"
        },
        {
          "yaw": 1.9841903475704408,
          "pitch": 0.5156135578848478,
          "rotation": 1.5707963267948966,
          "target": "3-master-bedroom"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-kitchen",
      "name": "kitchen",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3474042771833745
      },
      "linkHotspots": [
        {
          "yaw": -2.3093496957748876,
          "pitch": 0.23887394542971307,
          "rotation": 4.71238898038469,
          "target": "0-living"
        },
        {
          "yaw": -2.2548548859492605,
          "pitch": 0.4561495580165129,
          "rotation": 1.5707963267948966,
          "target": "1-dining"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-master-bedroom",
      "name": "Master bedroom",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3474042771833745
      },
      "linkHotspots": [
        {
          "yaw": 1.9821665643326778,
          "pitch": 0.36585148464723716,
          "rotation": 0,
          "target": "1-dining"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-kids-bedroom",
      "name": "Kids Bedroom",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3474042771833745
      },
      "linkHotspots": [
        {
          "yaw": -0.5084810860859879,
          "pitch": 0.45776519146737193,
          "rotation": 0,
          "target": "0-living"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
