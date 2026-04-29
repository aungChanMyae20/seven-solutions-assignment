
export const generateMaskedUsername = (email: string): string => {
    if (!email || email === "anonymous") return "Anonymous";
    
    const emailLocal = email.split("@")[0];
    
    if (emailLocal.length <= 2) {
        return emailLocal.charAt(0) + "*".repeat(Math.max(0, emailLocal.length - 1));
    }
    
    return emailLocal.charAt(0) + "*".repeat(emailLocal.length - 2) + emailLocal.charAt(emailLocal.length - 1);
};
