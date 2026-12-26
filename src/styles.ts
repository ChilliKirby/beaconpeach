import { StyleSheet } from "react-native";
import { Spacing, appColors } from "./constants/theme";

 

const styles = StyleSheet.create({
  
  
  container: {
    flex: 1,
    justifyContent: 'center',
    flexDirection: 'row',
  },
  heroSection: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  safeArea: {
    flex: 1,
    gap: Spacing.four,
    backgroundColor:'#000000'
  },
  title: {
    textAlign: 'center',
    justifyContent: 'center',
    color: appColors.californiaPeach,
  }
});

export default styles;