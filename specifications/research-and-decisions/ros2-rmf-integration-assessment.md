# ROS 2 and Open-RMF Integration Assessment

Use [Gazebo ROS integration](https://gazebosim.org/docs/all/ros2_integration/) and the [Open-RMF fleet adapter reference](https://github.com/open-rmf/rmf_ros2/blob/main/rmf_fleet_adapter_python/README.md) as future integration points. Begin with offline recordings, an explicit mapping of robot identifiers and coordinate frames, and preservation of simulated versus wall time. Test gaps, duplicates and unknown transforms. Do not introduce ROS middleware into the public browser or rebuild fleet scheduling. RT-08 is outside the core MVP.
