// emv_tags.js
// EMV Tag Dictionary - EMVCo Book 3/4 core, scheme-agnostic, deterministic tags only
// format: b=binary, n=numeric, an=alphanumeric, ans=alphanumeric+special, cn=compressed numeric, constructed=nested TLV
// minLen/maxLen: in bytes. null = unbounded (constructed tags)

export const EMV_TAGS = {
  // =========================================================================
  // 1. TEMPLATES & CONSTRUCTED TAGS (BER-TLV Containers)
  // =========================================================================
  "61": { name: "Application Template",                          format: "constructed", minLen: 1, maxLen: null },
  "6F": { name: "File Control Information (FCI) Template",       format: "constructed", minLen: 1, maxLen: null },
  "70": { name: "READ RECORD Response Message Template",         format: "constructed", minLen: 1, maxLen: null },
  "71": { name: "Issuer Script Template 1",                      format: "constructed", minLen: 1, maxLen: null },
  "72": { name: "Issuer Script Template 2",                      format: "constructed", minLen: 1, maxLen: null },
  "73": { name: "Directory Discretionary Template",              format: "constructed", minLen: 1, maxLen: null },
  "77": { name: "Response Message Template Format 2",            format: "constructed", minLen: 1, maxLen: null },
  "80": { name: "Response Message Template Format 1",            format: "b",           minLen: 2, maxLen: null },
  "A5": { name: "FCI Proprietary Template",                      format: "constructed", minLen: 1, maxLen: null },
  "BF0C": { name: "FCI Issuer Discretionary Data",               format: "constructed", minLen: 1, maxLen: null },

  // =========================================================================
  // 2. APPLICATION SELECTION & CARD IDENTIFICATION
  // =========================================================================
  "4F":   { name: "Application Identifier (AID) - Card",                          format: "b",  minLen: 5,  maxLen: 16 },
  "50":   { name: "Application Label",                                             format: "ans", minLen: 1,  maxLen: 16 },
  "56":   { name: "Track 1 Data",                                                  format: "ans", minLen: 13, maxLen: 76 },
  "57":   { name: "Track 2 Equivalent Data",                                       format: "b",  minLen: 11, maxLen: 19 },
  "5A":   { name: "Application Primary Account Number (PAN)",                      format: "cn", minLen: 6,  maxLen: 10 },
  "5F20": { name: "Cardholder Name",                                               format: "ans", minLen: 2,  maxLen: 26 },
  "5F24": { name: "Application Expiration Date",                                   format: "n",  minLen: 3,  maxLen: 3  },
  "5F25": { name: "Application Effective Date",                                    format: "n",  minLen: 3,  maxLen: 3  },
  "5F28": { name: "Issuer Country Code",                                           format: "n",  minLen: 2,  maxLen: 2  },
  "5F2A": { name: "Transaction Currency Code",                                     format: "n",  minLen: 2,  maxLen: 2  },
  "5F2D": { name: "Language Preference",                                           format: "an", minLen: 2,  maxLen: 8  },
  "5F30": { name: "Service Code",                                                  format: "n",  minLen: 2,  maxLen: 2  },
  "5F34": { name: "Application Primary Account Number (PAN) Sequence Number",      format: "n",  minLen: 1,  maxLen: 1  },
  "5F36": { name: "Transaction Currency Exponent",                                 format: "n",  minLen: 1,  maxLen: 1  },
  "5F57": { name: "Account Type",                                                  format: "n",  minLen: 1,  maxLen: 1  },
  "84":   { name: "Dedicated File (DF) Name",                                      format: "b",  minLen: 5,  maxLen: 16 },
  "87":   { name: "Application Priority Indicator",                                format: "b",  minLen: 1,  maxLen: 1  },
  "88":   { name: "Short File Identifier (SFI)",                                   format: "b",  minLen: 1,  maxLen: 1  },
  "8C":   { name: "Card Risk Management Data Object List 1 (CDOL1)",               format: "b",  minLen: 1,  maxLen: 252 },
  "8D":   { name: "Card Risk Management Data Object List 2 (CDOL2)",               format: "b",  minLen: 1,  maxLen: 252 },
  "8E":   { name: "Cardholder Verification Method (CVM) List",                     format: "b",  minLen: 10, maxLen: 252 },
  "8F":   { name: "Certification Authority Public Key Index (CAPKI)",              format: "b",  minLen: 1,  maxLen: 1  },
  "90":   { name: "Issuer Public Key Certificate",                                 format: "b",  minLen: 1,  maxLen: 248 },
  "91":   { name: "Issuer Authentication Data",                                    format: "b",  minLen: 8,  maxLen: 16 },
  "92":   { name: "Issuer Public Key Remainder",                                   format: "b",  minLen: 1,  maxLen: 248 },
  "93":   { name: "Signed Static Application Data (SAD)",                          format: "b",  minLen: 1,  maxLen: 248 },
  "94":   { name: "Application File Locator (AFL)",                                format: "b",  minLen: 4,  maxLen: 252 },
  "97":   { name: "Transaction Certificate Data Object List (TDOL)",               format: "b",  minLen: 1,  maxLen: 252 },
  "9D":   { name: "Directory Definition File (DDF) Name",                          format: "b",  minLen: 5,  maxLen: 16 },

  // =========================================================================
  // 3. TRANSACTION DATA & AMOUNTS
  // =========================================================================
  "81":   { name: "Amount, Authorised (Binary)",                                   format: "b",  minLen: 4,  maxLen: 4  },
  "9A":   { name: "Transaction Date",                                              format: "n",  minLen: 3,  maxLen: 3  },
  "9C":   { name: "Transaction Type",                                              format: "n",  minLen: 1,  maxLen: 1  },
  "9F02": { name: "Amount, Authorised (Numeric)",                                  format: "n",  minLen: 6,  maxLen: 6  },
  "9F03": { name: "Amount, Other (Numeric)",                                       format: "n",  minLen: 6,  maxLen: 6  },
  "9F04": { name: "Amount, Other (Binary)",                                        format: "b",  minLen: 4,  maxLen: 4  },
  "9F06": { name: "Application Identifier (AID) - Terminal",                       format: "b",  minLen: 5,  maxLen: 16 },
  "9F07": { name: "Application Usage Control (AUC)",                               format: "b",  minLen: 2,  maxLen: 2  },
  "9F08": { name: "Application Version Number (Card)",                             format: "b",  minLen: 2,  maxLen: 2  },
  "9F09": { name: "Application Version Number (Terminal)",                         format: "b",  minLen: 2,  maxLen: 2  },
  "9F0B": { name: "Cardholder Name Extended",                                      format: "ans", minLen: 27, maxLen: 45 },
  "9F0D": { name: "Issuer Action Code - Default",                                  format: "b",  minLen: 5,  maxLen: 5  },
  "9F0E": { name: "Issuer Action Code - Denial",                                   format: "b",  minLen: 5,  maxLen: 5  },
  "9F0F": { name: "Issuer Action Code - Online",                                   format: "b",  minLen: 5,  maxLen: 5  },
  "9F11": { name: "Issuer Code Table Index",                                       format: "n",  minLen: 1,  maxLen: 1  },
  "9F12": { name: "Application Preferred Name",                                    format: "ans", minLen: 1,  maxLen: 16 },
  "9F13": { name: "Last Online Application Transaction Counter (ATC) Register",    format: "b",  minLen: 2,  maxLen: 2  },
  "9F14": { name: "Lower Consecutive Offline Limit",                               format: "b",  minLen: 1,  maxLen: 1  },
  "9F15": { name: "Merchant Category Code (MCC)",                                  format: "n",  minLen: 2,  maxLen: 2  },
  "9F16": { name: "Merchant Identifier",                                           format: "ans", minLen: 15, maxLen: 15 },
  "9F17": { name: "Personal Identification Number (PIN) Try Counter",              format: "b",  minLen: 1,  maxLen: 1  },
  "9F18": { name: "Issuer Script Identifier",                                      format: "b",  minLen: 4,  maxLen: 4  },
  "9F1A": { name: "Terminal Country Code",                                         format: "n",  minLen: 2,  maxLen: 2  },
  "9F1B": { name: "Terminal Floor Limit",                                          format: "b",  minLen: 4,  maxLen: 4  },
  "9F1C": { name: "Terminal Identification",                                       format: "an", minLen: 8,  maxLen: 8  },
  "9F1E": { name: "Interface Device (IFD) Serial Number",                          format: "an", minLen: 8,  maxLen: 8  },
  "9F1F": { name: "Track 1 Discretionary Data",                                    format: "ans", minLen: 1,  maxLen: 56 },
  "9F20": { name: "Track 2 Discretionary Data",                                    format: "cn", minLen: 1,  maxLen: 11 },
  "9F21": { name: "Transaction Time",                                              format: "n",  minLen: 3,  maxLen: 3  },

  // =========================================================================
  // 4. CRYPTOGRAM & AUTHENTICATION
  // =========================================================================
  "9F22": { name: "Certification Authority Public Key Index (Terminal)",           format: "b",  minLen: 1,  maxLen: 1  },
  "9F23": { name: "Upper Consecutive Offline Limit",                               format: "b",  minLen: 1,  maxLen: 1  },
  "9F26": { name: "Application Cryptogram (AC)",                                   format: "b",  minLen: 8,  maxLen: 8  },
  "9F27": { name: "Cryptogram Information Data (CID)",                             format: "b",  minLen: 1,  maxLen: 1  },
  "9F32": { name: "Issuer Public Key Exponent",                                    format: "b",  minLen: 1,  maxLen: 3  },
  "9F36": { name: "Application Transaction Counter (ATC)",                         format: "b",  minLen: 2,  maxLen: 2  },
  "9F37": { name: "Unpredictable Number (UN)",                                     format: "b",  minLen: 4,  maxLen: 4  },
  "9F38": { name: "Processing Options Data Object List (PDOL)",                    format: "b",  minLen: 0,  maxLen: 252 },
  "9F39": { name: "Point-of-Service (POS) Entry Mode",                             format: "n",  minLen: 1,  maxLen: 1  },
  "9F3A": { name: "Amount, Reference Currency",                                    format: "b",  minLen: 4,  maxLen: 4  },
  "9F3B": { name: "Application Reference Currency",                                format: "n",  minLen: 2,  maxLen: 8  },
  "9F3C": { name: "Transaction Reference Currency Code",                           format: "n",  minLen: 2,  maxLen: 2  },
  "9F3D": { name: "Transaction Reference Currency Exponent",                       format: "n",  minLen: 1,  maxLen: 1  },
  "9F40": { name: "Additional Terminal Capabilities",                              format: "b",  minLen: 5,  maxLen: 5  },
  "9F41": { name: "Transaction Sequence Counter",                                  format: "n",  minLen: 2,  maxLen: 4  },
  "9F42": { name: "Application Currency Code",                                     format: "n",  minLen: 2,  maxLen: 2  },
  "9F43": { name: "Application Reference Currency Exponent",                       format: "n",  minLen: 1,  maxLen: 4  },
  "9F44": { name: "Application Currency Exponent",                                 format: "n",  minLen: 1,  maxLen: 1  },
  "9F45": { name: "Data Authentication Code",                                      format: "b",  minLen: 2,  maxLen: 2  },
  "9F46": { name: "ICC Public Key Certificate",                                    format: "b",  minLen: 1,  maxLen: 248 },
  "9F47": { name: "ICC Public Key Exponent",                                       format: "b",  minLen: 1,  maxLen: 3  },
  "9F48": { name: "ICC Public Key Remainder",                                      format: "b",  minLen: 1,  maxLen: 248 },
  "9F49": { name: "Dynamic Data Authentication Data Object List (DDOL)",           format: "b",  minLen: 0,  maxLen: 252 },
  "9F4A": { name: "Static Data Authentication Tag List",                           format: "b",  minLen: 1,  maxLen: 252 },
  "9F4B": { name: "Signed Dynamic Application Data (SDAD)",                        format: "b",  minLen: 1,  maxLen: 248 },
  "9F4C": { name: "ICC Dynamic Number",                                            format: "b",  minLen: 2,  maxLen: 8  },
  "9F4D": { name: "Log Entry",                                                     format: "b",  minLen: 2,  maxLen: 2  },
  "9F4E": { name: "Merchant Name and Location",                                    format: "ans", minLen: 1,  maxLen: null },
  "9F4F": { name: "Log Format",                                                    format: "b",  minLen: 1,  maxLen: 252 },

  // =========================================================================
  // 5. TERMINAL VERIFICATION & CVM
  // =========================================================================
  "82":   { name: "Application Interchange Profile (AIP)",                         format: "b",  minLen: 2,  maxLen: 2  },
  "95":   { name: "Terminal Verification Results (TVR)",                            format: "b",  minLen: 5,  maxLen: 5  },
  "98":   { name: "Transaction Certificate (TC) Hash Value",                        format: "b",  minLen: 20, maxLen: 20 },
  "99":   { name: "Transaction PIN Data",                                           format: "b",  minLen: 8,  maxLen: 8  },
  "9B":   { name: "Transaction Status Information (TSI)",                           format: "b",  minLen: 2,  maxLen: 2  },
  "9F33": { name: "Terminal Capabilities",                                         format: "b",  minLen: 3,  maxLen: 3  },
  "9F34": { name: "Cardholder Verification Method (CVM) Results",                  format: "b",  minLen: 3,  maxLen: 3  },
  "9F35": { name: "Terminal Type",                                                 format: "n",  minLen: 1,  maxLen: 1  },
  "9F5B": { name: "Issuer Script Results",                                         format: "b",  minLen: 5,  maxLen: null },

}; 

// Export for ES module and browser global
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { EMV_TAGS };
} else if (typeof window !== 'undefined') {
  window.EMV_TAGS = EMV_TAGS;
}